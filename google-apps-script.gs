const WORKOUT_LOG_SHEET = "Workout Log";
const EXPECTED_SECRET = "CHANGE_ME";
const HEADERS = [
  "session_id",
  "routine_id",
  "routine_name",
  "session_date",
  "saved_at",
  "week_id",
  "week",
  "day_id",
  "day",
  "session_focus",
  "session_completion_percent",
  "exercise_id",
  "exercise_name",
  "category",
  "target",
  "done",
  "rpe",
  "set_targets",
  "set_entries",
  "entry_mode",
  "exercise_notes",
];

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Missing request body." });
    }

    const payload = JSON.parse(e.postData.contents);
    if (payload.secret !== EXPECTED_SECRET) {
      return jsonResponse({ ok: false, error: "Invalid secret." });
    }

    if (payload.action === "importRoutine") {
      return handleImportRoutine(payload);
    }

    if (!payload.spreadsheetId) {
      return jsonResponse({ ok: false, error: "Missing spreadsheetId." });
    }

    if (!Array.isArray(payload.exercises) || payload.exercises.length === 0) {
      return jsonResponse({ ok: false, error: "Missing exercises array." });
    }

    const spreadsheet = SpreadsheetApp.openById(payload.spreadsheetId);
    const sheet = getOrCreateLogSheet(spreadsheet);
    const rows = payload.exercises.map((exercise) => [
      payload.sessionId || "",
      payload.routineId || "",
      payload.routineName || "",
      payload.sessionDate || "",
      payload.savedAt || "",
      payload.weekId || "",
      payload.week || "",
      payload.dayId || "",
      payload.day || "",
      payload.sessionFocus || "",
      payload.completionPercent ?? "",
      exercise.exerciseId || "",
      exercise.exerciseName || "",
      exercise.category || "",
      exercise.target || "",
      exercise.done ? "TRUE" : "FALSE",
      exercise.rpe || "",
      Array.isArray(exercise.setTargets) ? exercise.setTargets.join("|") : "",
      Array.isArray(exercise.setEntries) ? exercise.setEntries.join("|") : "",
      exercise.entryMode || "",
      exercise.notes || "",
    ]);

    sheet
      .getRange(sheet.getLastRow() + 1, 1, rows.length, rows[0].length)
      .setValues(rows);

    return jsonResponse({ ok: true, rowsAppended: rows.length });
  } catch (error) {
    return jsonResponse({ ok: false, error: error.message });
  }
}

function getOrCreateLogSheet(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(WORKOUT_LOG_SHEET);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(WORKOUT_LOG_SHEET);
  }
  ensureHeader(sheet);
  return sheet;
}

function ensureHeader(sheet) {
  const existing = sheet.getLastRow() > 0
    ? sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), HEADERS.length)).getValues()[0]
    : [];
  const needsHeader = HEADERS.some((header, index) => existing[index] !== header);

  if (needsHeader) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }

  sheet.setFrozenRows(1);
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function handleImportRoutine(payload) {
  if (!payload.sourceSpreadsheetId) {
    return jsonResponse({ ok: false, error: "Missing sourceSpreadsheetId." });
  }

  const spreadsheet = SpreadsheetApp.openById(payload.sourceSpreadsheetId);
  const sheet = payload.sourceSheetName
    ? spreadsheet.getSheetByName(payload.sourceSheetName)
    : spreadsheet.getSheets()[0];

  if (!sheet) {
    return jsonResponse({ ok: false, error: "Sheet tab not found." });
  }

  const values = sheet.getDataRange().getDisplayValues();
  const routine = parseRoutineSheet(values, spreadsheet.getName());

  return jsonResponse({
    ok: true,
    routine,
    routineName: spreadsheet.getName(),
    sheetName: sheet.getName(),
  });
}

function parseRoutineSheet(values, spreadsheetName) {
  const firstWeekRow = findFirstWeekRow(values);
  const columnAValues = values.slice(0, firstWeekRow).map((row) => (row[0] || "").trim()).filter(Boolean);
  const meta = columnAValues.slice(0, 5);
  const globalNotes = columnAValues.slice(5);
  const weekRows = findWeekRows(values);
  const dayBlocks = [2, 8, 14];
  const weeks = weekRows.map((startRow, weekIndex) => {
    const nextWeekRow = weekRows[weekIndex + 1] || values.length;
    const weekLabel = readCell(values, startRow, 3) || `Semana ${weekIndex + 1}`;
    return {
      id: `week-${weekIndex + 1}`,
      label: weekLabel,
      days: dayBlocks.map((baseColumn, dayIndex) => parseDayBlock(values, startRow, nextWeekRow, baseColumn, dayIndex)),
    };
  });

  return {
    athlete: spreadsheetName || "Rutina importada",
    routineName: spreadsheetName || "Rutina importada",
    meta,
    globalNotes,
    weeks,
  };
}

function parseDayBlock(values, startRow, endRow, baseColumn, dayIndex) {
  const dayLabel = readCell(values, startRow + 1, baseColumn + 1) || `Dia ${dayIndex + 1}`;
  const exercises = [];

  for (let rowIndex = startRow + 2; rowIndex < endRow; rowIndex += 1) {
    const name = readCell(values, rowIndex, baseColumn + 1);
    const target = readCell(values, rowIndex, baseColumn + 2);
    const observation = readCell(values, rowIndex, baseColumn);
    const rpe = readCell(values, rowIndex, baseColumn + 3);

    if (!name && !target) {
      continue;
    }

    if (!name || /^semana\s+/i.test(name) || /^dia\s+/i.test(name)) {
      continue;
    }

    let note = observation;
    if (rpe) {
      note = note ? `${note} RPE marcado: ${rpe}.` : `RPE marcado: ${rpe}.`;
    }

    exercises.push({
      name,
      group: "",
      target: target || "-",
      note,
    });
  }

  return {
    id: `day-${dayIndex + 1}`,
    label: dayLabel,
    focus: "",
    exercises,
  };
}

function findFirstWeekRow(values) {
  for (let rowIndex = 0; rowIndex < values.length; rowIndex += 1) {
    if (/^semana\s+/i.test(readCell(values, rowIndex, 3))) {
      return rowIndex;
    }
  }
  return 5;
}

function findWeekRows(values) {
  const rows = [];
  for (let rowIndex = 0; rowIndex < values.length; rowIndex += 1) {
    if (/^semana\s+/i.test(readCell(values, rowIndex, 3))) {
      rows.push(rowIndex);
    }
  }
  return rows;
}

function readCell(values, rowIndex, columnIndex) {
  return ((values[rowIndex] || [])[columnIndex] || "").trim();
}

const WORKOUT_LOG_SHEET = "Workout Log";
const EXPECTED_SECRET = "CHANGE_ME";
const HEADERS = [
  "session_id",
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

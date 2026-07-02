const WORKOUT_LOG_SHEET = "Workout Log";
const EXPECTED_SECRET = "CHANGE_ME";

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
      payload.savedAt || "",
      payload.week || "",
      payload.day || "",
      payload.sessionFocus || "",
      payload.completionPercent ?? "",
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
    sheet.appendRow([
      "saved_at",
      "week",
      "day",
      "session_focus",
      "session_completion_percent",
      "exercise_name",
      "category",
      "target",
      "done",
      "rpe",
      "set_targets",
      "set_entries",
      "entry_mode",
      "exercise_notes",
    ]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

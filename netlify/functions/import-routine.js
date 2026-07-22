exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { ok: false, error: "Method not allowed." });
  }

  const webhookUrl = process.env.GAS_WEBHOOK_URL;
  const secret = process.env.GAS_WEBHOOK_SECRET;

  if (!webhookUrl || !secret) {
    return jsonResponse(500, {
      ok: false,
      error: "Missing Netlify environment variables.",
    });
  }

  try {
    const payload = JSON.parse(event.body || "{}");
    if (!payload.spreadsheetId) {
      return jsonResponse(400, { ok: false, error: "Missing spreadsheetId." });
    }

    const upstreamResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "importRoutine",
        sourceSpreadsheetId: payload.spreadsheetId,
        sourceSheetName: payload.sheetName || "",
        secret,
      }),
    });

    let upstreamBody = {};
    try {
      upstreamBody = await upstreamResponse.json();
    } catch {
      upstreamBody = {};
    }

    if (!upstreamResponse.ok || upstreamBody.ok === false) {
      return jsonResponse(upstreamResponse.status || 502, {
        ok: false,
        error: upstreamBody.error || `Upstream error ${upstreamResponse.status}`,
      });
    }

    return jsonResponse(200, upstreamBody);
  } catch (error) {
    return jsonResponse(500, {
      ok: false,
      error: error.message || "Unexpected error.",
    });
  }
};

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  };
}

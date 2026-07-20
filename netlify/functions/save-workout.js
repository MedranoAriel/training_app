exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { ok: false, error: "Method not allowed." });
  }

  const webhookUrl = process.env.GAS_WEBHOOK_URL;
  const secret = process.env.GAS_WEBHOOK_SECRET;
  const spreadsheetId = process.env.GAS_SPREADSHEET_ID;

  if (!webhookUrl || !secret || !spreadsheetId) {
    return jsonResponse(500, {
      ok: false,
      error: "Missing Netlify environment variables.",
    });
  }

  try {
    const payload = JSON.parse(event.body || "{}");
    if (!Array.isArray(payload.exercises) || payload.exercises.length === 0) {
      return jsonResponse(400, { ok: false, error: "Missing exercises array." });
    }

    const relayPayload = {
      ...payload,
      spreadsheetId,
      secret,
    };

    const upstreamResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(relayPayload),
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

    return jsonResponse(200, {
      ok: true,
      rowsAppended: upstreamBody.rowsAppended || 0,
    });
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

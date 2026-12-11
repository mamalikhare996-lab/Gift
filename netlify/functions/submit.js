exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
  try {
    const body = JSON.parse(event.body || "{}");
    if (!body.answers || Object.keys(body.answers).length !== 10) {
      return { statusCode: 400, body: "Please answer all 10 questions." };
    }
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return { statusCode: 500, body: "Server is not configured." };
    const response = await fetch(`${url}/rest/v1/responses`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ answers: body.answers, no_count: Number(body.noCount || 0), elaine_count: Number(body.elaineCount || 0) })
    });
    if (!response.ok) return { statusCode: 502, body: await response.text() };
    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (e) { return { statusCode: 400, body: "Invalid request." }; }
};

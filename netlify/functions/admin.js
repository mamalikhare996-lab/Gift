exports.handler = async (event) => {
  if (event.httpMethod !== "GET") return { statusCode: 405, body: "Method not allowed" };
  const supplied = event.headers["x-admin-code"] || event.headers["X-Admin-Code"];
  if (!process.env.ADMIN_CODE || supplied !== process.env.ADMIN_CODE) {
    return { statusCode: 401, body: "Unauthorized" };
  }
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { statusCode: 500, body: "Server is not configured." };
  const response = await fetch(`${url}/rest/v1/responses?select=id,answers,no_count,elaine_count,created_at&order=created_at.desc`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` }
  });
  if (!response.ok) return { statusCode: 502, body: "Could not load responses." };
  return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: await response.text() };
};

const { getStore } = require("@netlify/blobs");

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  const supplied = event.headers["x-admin-code"] || event.headers["X-Admin-Code"];
  const expected = process.env.ADMIN_CODE;

  if (!expected || supplied !== expected) {
    return { statusCode: 401, body: "Unauthorized" };
  }

  try {
    const store = getStore("elaine-gift-responses");
    const listed = await store.list({ prefix: "response-" });
    const records = await Promise.all(
      listed.blobs.map(({ key }) => store.get(key, { type: "json" }))
    );

    const data = records
      .filter(Boolean)
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: "Could not load responses." };
  }
};

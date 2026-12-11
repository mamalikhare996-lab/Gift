const { getStore } = require("@netlify/blobs");
const { randomUUID } = require("node:crypto");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    const body = JSON.parse(event.body || "{}");

    if (!body.answers || Object.keys(body.answers).length !== 10) {
      return {
        statusCode: 400,
        body: "Please answer all 10 questions."
      };
    }

    const store = getStore("elaine-gift-responses");
    const id = `${Date.now()}-${randomUUID()}`;

    const record = {
      id,
      answers: body.answers,
      no_count: Number(body.noCount || 0),
      elaine_count: Number(body.elaineCount || 0),
      created_at: new Date().toISOString()
    };

    await store.setJSON(`response-${id}`, record);

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true })
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: "Could not save the answers."
    };
  }
};

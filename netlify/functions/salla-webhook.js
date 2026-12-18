export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ ok: false, error: "Method not allowed" }),
    };
  }

  try {
    const payload = event.body ? JSON.parse(event.body) : {};
    const eventName = payload.event || "unknown";
    const orderId = payload?.data?.id || payload?.data?.reference_id || null;

    console.log("Salla webhook received:", {
      event: eventName,
      orderId,
    });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true, event: eventName, orderId }),
    };
  } catch (err) {
    console.error("Invalid JSON payload:", err);
    return {
      statusCode: 400,
      body: JSON.stringify({ ok: false, error: "Invalid JSON" }),
    };
  }
};

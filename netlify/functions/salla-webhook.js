let ordersStorage = [];

exports.handler = async (event, context) => {
  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ordersStorage)
    };
  }

  if (event.httpMethod === 'POST') {
    try {
      const body = JSON.parse(event.body);
      body.type='مفرد'
      ordersStorage.push(body);
      if (ordersStorage.length > 50) ordersStorage.shift();
      return {
        statusCode: 200,
        body: JSON.stringify({ ok: true, message: 'Webhook received' })
      };
    } catch (e) {
      return { statusCode: 400, body: 'Invalid JSON' };
    }
  }

  return { statusCode: 405, body: 'Method not allowed' };
};

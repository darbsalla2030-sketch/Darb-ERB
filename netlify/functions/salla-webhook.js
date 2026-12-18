const SUPABASE_URL = 'https://<PROJECT_ID>.supabase.co';
const SUPABASE_ANON_KEY = '<ANON_KEY>';

exports.handler = async (event, context) => {
  if (event.httpMethod === 'POST') {
    try {
      const body = JSON.parse(event.body);
      body.type = 'مفرد';

      const response = await fetch(`${SUPABASE_URL}/rest/v1/salla_orders`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          reference_id: String(body.data?.reference_id || body.id),
          total: Number(body.amount || 0)
        })
      });

      if (!response.ok) {
        throw new Error('Failed to insert into Supabase');
      }

      return {
        statusCode: 200,
        body: JSON.stringify({ ok: true, message: 'Saved to Supabase' })
      };
    } catch (e) {
      console.error(e);
      return { statusCode: 500, body: 'Error saving order' };
    }
  }

  return { statusCode: 405, body: 'Method not allowed' };
};

const allowedOrigins = new Set([
  'https://leuyennhi67.github.io',
  'http://localhost:3000',
  'http://localhost:5000',
]);

function corsHeaders(origin: string | null) {
  const allowOrigin = origin && allowedOrigins.has(origin)
    ? origin
    : 'https://leuyennhi67.github.io';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

Deno.serve(async (request) => {
  const origin = request.headers.get('origin');
  const headers = { ...corsHeaders(origin), 'Content-Type': 'application/json' };

  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders(origin) });
  }
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
  }

  try {
    const requestBody = await request.json();
    if (!Array.isArray(requestBody.contents)) {
      return new Response(JSON.stringify({ error: 'Invalid chat request' }), { status: 400, headers });
    }

    const apiKey = Deno.env.get('GEMINI_API_KEY');
    const model = Deno.env.get('GEMINI_MODEL') ?? 'gemini-3.5-flash';
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Gemini is not configured' }), { status: 503, headers });
    }

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify(requestBody),
      },
    );

    return new Response(await geminiResponse.text(), {
      status: geminiResponse.status,
      headers,
    });
  } catch (_) {
    return new Response(JSON.stringify({ error: 'Unable to process chat request' }), {
      status: 500,
      headers,
    });
  }
});

// Netlify Edge Function: CORS proxy for Zermelo API
// Handles token exchange and appointment fetching

export default async (request, context) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // Handle preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  const url = new URL(request.url);
  
  // Expected: /zermelo-proxy?school=mijnschool&path=/api/v3/oauth/token
  const school = url.searchParams.get('school');
  const path = url.searchParams.get('path');

  if (!school || !path) {
    return new Response(JSON.stringify({ error: 'Missing school or path parameter' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  // Only allow zportal.nl domains
  const targetBase = `https://${encodeURIComponent(school)}.zportal.nl`;
  
  // Build target URL with all remaining query params (except school and path)
  const forwardParams = new URLSearchParams();
  for (const [key, value] of url.searchParams) {
    if (key !== 'school' && key !== 'path') {
      forwardParams.append(key, value);
    }
  }

  const targetUrl = `${targetBase}${path}${forwardParams.toString() ? '?' + forwardParams.toString() : ''}`;

  try {
    const init = {
      method: request.method,
      headers: { 'Content-Type': request.headers.get('Content-Type') || 'application/x-www-form-urlencoded' },
    };

    if (request.method === 'POST') {
      init.body = await request.text();
    }

    const response = await fetch(targetUrl, init);
    const body = await response.text();

    return new Response(body, {
      status: response.status,
      headers: {
        ...corsHeaders,
        'Content-Type': response.headers.get('Content-Type') || 'application/json',
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Proxy error: ' + err.message }), {
      status: 502,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
};

export const config = { path: '/zermelo-proxy' };

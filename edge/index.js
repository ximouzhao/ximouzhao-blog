const KV_NAMESPACE = 'blog_views';
const SLUG_RE = /^[a-zA-Z0-9_-]{1,120}$/;
const BOT_UA_RE =
  /bot|crawler|spider|slurp|headless|lighthouse|pagespeed|curl|wget|python-requests|python-urllib|go-http-client|scrapy|axios|node-fetch|undici|httpie|postman|insomnia/i;

const ALLOWED_ORIGINS = new Set([
  'https://ximouzhao.com',
  'https://www.ximouzhao.com',
]);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  try {
    const { hostname } = new URL(origin);
    return (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.endsWith('.ximouzhao.com') ||
      hostname.endsWith('.er.aliyun-esa.net') ||
      hostname.endsWith('.pages.aliyun-esa.net')
    );
  } catch {
    return false;
  }
}

function buildHeaders(origin, extra = {}) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    ...extra,
  };
  if (origin && isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Vary'] = 'Origin';
  }
  return headers;
}

function jsonResponse(body, status = 200, origin = '') {
  return new Response(JSON.stringify(body), {
    status,
    headers: buildHeaders(origin),
  });
}

function getEdgeKv() {
  if (typeof EdgeKV === 'undefined') {
    throw new Error('EdgeKV runtime global is unavailable');
  }
  return new EdgeKV({ namespace: KV_NAMESPACE });
}

function kvKey(slug) {
  return `views_${slug}`;
}

async function readCount(kv, slug) {
  const raw = await kv.get(kvKey(slug), { type: 'text' });
  if (raw === undefined || raw === null || raw === '') return 0;
  const parsed = Number.parseInt(String(raw), 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

async function handleViews(request, url) {
  const origin = request.headers.get('origin') || '';

  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: buildHeaders(origin, {
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '86400',
      }),
    });
  }

  if (request.method !== 'GET' && request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405, origin);
  }

  // Batch read support: GET /api/views?slugs=a,b,c (up to 30 slugs)
  if (request.method === 'GET' && url.searchParams.has('slugs')) {
    const rawSlugs = (url.searchParams.get('slugs') || '')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => SLUG_RE.test(s))
      .slice(0, 30);

    if (rawSlugs.length === 0) {
      return jsonResponse({ error: 'Invalid slugs parameter' }, 400, origin);
    }

    const kv = getEdgeKv();
    const entries = await Promise.all(
      rawSlugs.map(async (slug) => [slug, await readCount(kv, slug)])
    );
    return jsonResponse({ views: Object.fromEntries(entries) }, 200, origin);
  }

  const slug = (url.searchParams.get('slug') || '').trim();
  if (!SLUG_RE.test(slug)) {
    return jsonResponse({ error: 'Invalid slug parameter' }, 400, origin);
  }

  const kv = getEdgeKv();
  const current = await readCount(kv, slug);

  if (request.method === 'GET') {
    return jsonResponse({ slug, views: current, counted: false }, 200, origin);
  }

  // POST: guard against cross-site abuse and bots
  if (!isAllowedOrigin(origin)) {
    return jsonResponse({ error: 'Forbidden origin' }, 403, origin);
  }

  const ua = request.headers.get('user-agent') || '';
  if (!ua || BOT_UA_RE.test(ua)) {
    return jsonResponse(
      { slug, views: current, counted: false, reason: 'bot' },
      200,
      origin
    );
  }

  const next = current + 1;
  await kv.put(kvKey(slug), String(next));
  return jsonResponse({ slug, views: next, counted: true }, 200, origin);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      if (url.pathname === '/api/health') {
        return jsonResponse({
          ok: true,
          service: 'ximouzhao-blog-edge',
          namespace: KV_NAMESPACE,
          kvAvailable: typeof EdgeKV !== 'undefined',
        });
      }

      if (url.pathname === '/api/views') {
        return await handleViews(request, url);
      }
    } catch (err) {
      const origin = request.headers.get('origin') || '';
      return jsonResponse(
        { error: 'Edge function error', detail: String(err?.message || err) },
        500,
        origin
      );
    }

    if (env && env.Assets && typeof env.Assets.fetch === 'function') {
      return env.Assets.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};

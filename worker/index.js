// Serve the statically exported Next.js site through the assets binding.
function withCacheHeaders(pathname, response) {
  const headers = new Headers(response.headers);
  if (
    pathname.startsWith('/_next/static/') ||
    pathname.startsWith('/icons/') ||
    pathname.startsWith('/gallery/') ||
    pathname.startsWith('/images/')
  ) {
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (pathname === '/manifest.webmanifest') {
    headers.set('Cache-Control', 'public, max-age=3600');
  } else {
    headers.set('Cache-Control', 'no-cache');
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

async function serveAsset(env, request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  const first = await env.ASSETS.fetch(request);
  if (first && first.status !== 404) {
    return withCacheHeaders(pathname, first);
  }

  // Clean-URL fallback for the exported site:
  //   /en            -> /en.html
  //   /es/           -> /es.html
  //   /en/privacy    -> /en/privacy.html
  const candidates = [];
  const base = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (!pathname.endsWith('/') && base !== '') {
    candidates.push(new URL(`${pathname}/`, url.origin));
  }
  if (!/\.\w+$/.test(base) && base !== '') {
    candidates.push(new URL(`${base}.html`, url.origin));
  }

  for (const candidate of candidates) {
    const attempt = await env.ASSETS.fetch(new Request(candidate.toString(), request));
    if (attempt && attempt.status !== 404) {
      return withCacheHeaders(pathname, attempt);
    }
  }

  return first; // 404.html will be handled by the assets binding
}

const CANONICAL_HOST = 'www.nutibarasculpturepark.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method;

    // Canonical hostname: redirect the bare apex to www with a 301 so Google
    // indexes a single URL set (no apex/www split). localhost/dev hosts are
    // left untouched so local previews keep working.
    if (url.hostname === 'nutibarasculpturepark.com') {
      const canonical = new URL(request.url);
      canonical.hostname = CANONICAL_HOST;
      return Response.redirect(canonical, 301);
    }

    if (pathname === '/api/weather') {
      return Response.json(
        { error: 'Use the official SIATA forecast linked from the site.' },
        { status: 410, headers: { 'Cache-Control': 'no-store' } },
      );
    }

    // Root resolves to the Spanish homepage (largest market).
    if (method === 'GET' && pathname === '/') {
      return Response.redirect(new URL('/es/', url.origin), 301);
    }

    return serveAsset(env, request);
  },
};

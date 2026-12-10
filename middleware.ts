import { NextResponse } from 'next/server';

/**
 * Vantage is offline. Every page and API route, including cron jobs, returns
 * this notice. To bring the site back, delete this file (or revert the commit
 * that added it).
 */
const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Vantage is offline</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center;
         font-family: system-ui, -apple-system, sans-serif; background: #0b0b0f; color: #e8e8ee; }
  main { max-width: 32rem; padding: 2rem; text-align: center; }
  h1 { font-size: 1.5rem; margin: 0 0 .75rem; }
  p { color: #9a9aa6; line-height: 1.6; margin: 0; }
</style>
</head>
<body>
<main>
  <h1>Vantage is offline.</h1>
  <p>This service has been retired. Thanks for stopping by.</p>
</main>
</body>
</html>`;

export function middleware() {
  return new NextResponse(PAGE, {
    status: 503,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export const config = { matcher: '/:path*' };

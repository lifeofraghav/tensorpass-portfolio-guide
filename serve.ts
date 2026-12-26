// Local preview on http://localhost:4530. With ?testwallet it adds test/test-wallet.js, a scripted stand in for
// AI Wallet that drives the real tools and cards with no account. dist/ never holds it.
const ROOT = import.meta.dir;
await import('./build.ts');
Bun.serve({
  port: Number(process.env.PORT || 4530),
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname);
    const file = path === '/test-wallet.js' ? Bun.file(`${ROOT}/test/test-wallet.js`) : Bun.file(`${ROOT}/dist${path}`);
    if (path.includes('..') || !(await file.exists())) {
      return new Response('Not found', { status: 404 });
    }
    if (path === '/index.html' && url.searchParams.has('testwallet')) {
      const page = (await file.text()).replace('<head>', '<head><script src="/test-wallet.js"></script>');
      return new Response(page, { headers: { 'content-type': 'text/html; charset=utf-8' } });
    }
    return new Response(file, { headers: { 'cache-control': 'no-store' } });
  },
});
console.log('http://localhost:4530');

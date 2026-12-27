// Cloudflare serves files before invoking this module. The separate handler
// also gives the deployment an exportable script and an ETag for backups.
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/version' && request.method === 'GET') {
      return Response.json({source: 'JSFiddle 452', baseline: '2026-10-27'}, {
        headers: { 'Cache-Control':'no-store' }
      });
    }
    return new Response('Not found', {status:404, headers:{'Content-Type':'text/plain;charset=utf-8'}});
  }
};

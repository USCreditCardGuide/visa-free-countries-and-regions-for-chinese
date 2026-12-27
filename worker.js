import { createRemoteJWKSet, jwtVerify } from 'jose';
import { allowed, audience, contentTypes, maxBytes, route } from './release.js';

const issuer = 'https://token.actions.githubusercontent.com';
const keys = createRemoteJWKSet(new URL(issuer + '/.well-known/jwks'), {timeoutDuration: 6000});
const deny = () => new Response('Forbidden', {status:403});
const version = info => Response.json(info, {headers:{'Cache-Control':'no-store'}});

async function publish(request, env) {
  const auth = request.headers.get('Authorization');
  if (request.url !== route || !auth?.startsWith('Bearer ') || auth.length>12000) return deny();
  const size = Number(request.headers.get('Content-Length'));
  if (!size || size > maxBytes || request.headers.get('Content-Encoding')) return deny();
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength !== size) return deny();
  let update, body;
  try {
    const {payload} = await jwtVerify(auth.slice(7),keys,{
      issuer, algorithms:['RS256'], audience:await audience(bytes),
      maxTokenAge:'3 minutes', requiredClaims:['exp','iat','sha','repository_id','workflow_ref']
    });
    body = new TextDecoder('utf-8',{fatal:true}).decode(bytes);
    update = JSON.parse(body);
    if (!allowed(payload, update)) return deny();
  } catch {
    return deny();
  }
  const prior = await env.RELEASES.get('current','json');
  if (prior && Number(prior.number) >= Number(update.number)) {
    return prior.sha === update.sha ? version({sha:prior.sha}) : new Response('Superseded', {status:409});
  }
  // One write publishes all app files together. No request can supply a storage key.
  await env.RELEASES.put('current',body);
  return version({sha:update.sha});
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/_publish' && request.method === 'POST') return publish(request, env);
    if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405});
    const file = path === '/' ? 'index.html' : path.slice(1);
    if (path !== '/version' && !Object.hasOwn(contentTypes,file)) return env.ASSETS.fetch(request);

    let active;
    try { active = await env.RELEASES.get('current','json'); }
    catch { console.warn('Release unavailable, using static assets'); }
    if (path === '/version') {
      return version(active ? {sha:active.sha,run:active.run} : {baseline:'JSFiddle 452'});
    }
    if (!active?.files?.[file]) return env.ASSETS.fetch(request);

    const tag = '"'+active.sha+'-'+file+'"';
    const headers = {
      'Content-Type':contentTypes[file], 'Cache-Control':'public, max-age=0, must-revalidate',
      'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'no-referrer',
      'Content-Security-Policy':MAP_CSP, 'ETag':tag, 'X-Map-Revision':active.sha
    };
    if (request.headers.get('If-None-Match') === tag) return new Response(null,{status:304,headers});
    return new Response(request.method==='HEAD' ? null : active.files[file],{headers});
  }
};

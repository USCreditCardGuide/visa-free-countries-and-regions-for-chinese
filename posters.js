// The normal map stays small. Only /map.png reads the selected binary from KV.
export const imagePath = '/map.png';
export const imageWidth = 1600, imageHeight = 900;
export const imageBudget = 8 * 1024 * 1024;

export function frameAt(frames, now = Date.now()) {
  return frames?.findLast(frame => frame.from <= now);
}

export async function digest(bytes) {
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), n => n.toString(16).padStart(2,'0')).join('');
}

// The signed manifest carries only times and image hashes. Reject arbitrary
// timestamps, object names and mismatched content before committing the release.
export async function unpackPosters(posters, countries) {
  if (!Array.isArray(posters) || posters[0]?.from !== 0) throw Error('Missing initial PNG');
  const transitions = new Set(countries.filter(row=>row.next).map(row=>Date.parse(row.next.from)));
  const frames = [], blobs = new Map();
  let previous = -1;
  for (const {from, png} of posters) {
    if (!Number.isSafeInteger(from) || from <= previous || (from !== 0 && !transitions.has(from))) {
      throw Error('Invalid PNG transition');
    }
    previous = from;
    if (typeof png !== 'string' || png.length > 1024*1024) throw Error('Invalid PNG length');
    const bytes = Uint8Array.from(atob(png), c=>c.charCodeAt(0));
    const data = new DataView(bytes.buffer);
    if (bytes.length < 45 || data.getUint32(0)!==0x89504e47 || data.getUint32(4)!==0x0d0a1a0a ||
        data.getUint32(12)!==0x49484452 || data.getUint32(16)!==imageWidth ||
        data.getUint32(20)!==imageHeight || data.getUint32(bytes.length-8)!==0x49454e44 ||
        data.getUint32(bytes.length-4)!==0xae426082) throw Error('Invalid map PNG');
    const hash = await digest(bytes);
    blobs.set('png:'+hash,bytes);
    frames.push({from, hash, size:bytes.length});
  }
  return {frames, blobs};
}

export async function posterResponse(request, env, active, now = Date.now()) {
  const frame = frameAt(active?.frames,now);
  if (frame) {
    const tag = '"'+frame.hash+'"';
    const headers = {
      'Content-Type':'image/png', 'X-Content-Type-Options':'nosniff',
      'Cache-Control':'public, no-cache, must-revalidate, no-transform',
      'X-Map-Revision':active.sha, 'ETag':tag
    };
    const match = request.headers.get('If-None-Match')?.split(',').some(t=>{
      const v=t.trim();
      return v==='*' || v===tag || v==='W/'+tag;
    });
    if (match) return new Response(null,{status:304,headers});
    try {
      const body = await env.RELEASES.get('png:'+frame.hash, 'arrayBuffer');
      if (body?.byteLength === frame.size) {
        headers['Content-Length']=String(frame.size);
        return new Response(request.method==='HEAD' ? null : body,{headers});
      }
    } catch { console.warn('Map PNG unavailable, using static fallback'); }
  }
  // A new key can propagate later than the manifest at another edge.
  const fallback = await env.ASSETS.fetch(request);
  const headers = new Headers(fallback.headers);
  headers.set('Cache-Control','no-store');
  return new Response(fallback.body,{status:fallback.status,headers});
}

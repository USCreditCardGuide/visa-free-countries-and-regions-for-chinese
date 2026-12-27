export const contentTypes = {
  'index.html':'text/html; charset=utf-8',
  'categories.js':'application/javascript; charset=utf-8',
  'map.js':'application/javascript; charset=utf-8',
  'style.css':'text/css; charset=utf-8',
  'countries.json':'application/json; charset=utf-8'
};
export const maxBytes = 256 * 1024;
export const route = 'https://visa.uscreditcardguide.com/_publish';
export const repo = 'USCreditCardGuide/visa-free-countries-and-regions-for-chinese';
export const ref = 'refs/heads/master';

export async function audience(bytes) {
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return 'urn:usccg:visa-map:' + Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
}

// The signed job must come from our push workflow, never from a fork or pull request.
export function allowed(job, release) {
  return job.repository_id === '194535620' && job.repository_owner_id === '63688128' &&
    job.repository === repo && job.ref === ref && job.event_name === 'push' &&
    job.workflow_ref === repo + '/.github/workflows/map.yml@' + ref &&
    job.sha === release.sha && /^[a-f0-9]{40}$/.test(job.sha) &&
    job.run_id === release.run && /^\d{1,18}$/.test(job.run_id) &&
    job.run_number === release.number && /^[1-9]\d{0,10}$/.test(job.run_number) &&
    Object.keys(release.files).length === Object.keys(contentTypes).length &&
    Object.keys(contentTypes).every(name => typeof release.files[name] === 'string' && release.files[name].length > 0);
}

// Only allow hash-stamped assets on the map origin.
export function mapAssets(source) {
  const refs=[...source.matchAll(/['"]\.\/(assets\/[a-z]+-([a-f0-9]{12})\.(?:json|js))['"]/g)];
  const assets=refs.map(([,path,hash])=>({path,hash}));
  if (assets.length!==2 || !assets.some(a=>a.path.endsWith('.json')) || !assets.some(a=>a.path.endsWith('.js'))) {
    throw Error('Expected both static map assets');
  }
  return assets;
}

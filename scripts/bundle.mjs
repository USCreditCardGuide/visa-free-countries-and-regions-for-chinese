import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
const headers=readFileSync('_headers','utf8');
await build({
  entryPoints:['worker.js'], outfile:'build/worker.mjs', platform:'browser',
  bundle:true, format:'esm', target:'es2022', legalComments:'inline',
  define:{MAP_CSP:JSON.stringify(headers.match(/Content-Security-Policy: (.*)/)[1])}
});

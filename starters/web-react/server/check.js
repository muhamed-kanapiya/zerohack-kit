// Check which free AI providers work with your keys: npm run check
import { PROVIDERS, askDetailed } from './ai.js';
for (const name of Object.keys(PROVIDERS)) {
  if (!PROVIDERS[name].key()) { console.log(`  -  ${name.padEnd(11)} no key`); continue; }
  const r = await askDetailed('Reply with just: OK', { providers: [name], cache: false });
  console.log(r.demo ? `  !! ${name.padEnd(11)} ${(r.errors.at(-1) || '').slice(0, 100)}` : `  OK ${name.padEnd(11)} ${PROVIDERS[name].model()}`);
}

// Check which free AI providers work with your keys.
//   node ai/js/check.js
import { PROVIDERS, askDetailed } from './ai.js';

console.log('ZeroHack Kit: checking AI providers...\n');
let ok = 0;
for (const name of Object.keys(PROVIDERS)) {
  if (!PROVIDERS[name].key()) {
    console.log(`  -  ${name.padEnd(11)} no key (skipped)`);
    continue;
  }
  const r = await askDetailed('Reply with just: OK', { providers: [name], cache: false, timeoutMs: 20000 })
    .catch((e) => ({ demo: true, errors: [e.message] }));
  if (!r.demo) {
    ok++;
    console.log(`  OK ${name.padEnd(11)} ${PROVIDERS[name].model()}`);
  } else {
    console.log(`  !! ${name.padEnd(11)} ${(r.errors.at(-1) || 'failed').slice(0, 120)}`);
  }
}
console.log(ok > 0
  ? `\n${ok} provider(s) ready. You're good to hack.`
  : '\nNo working providers yet. See ai/README.md to get free keys. Demo mode still works.');

// Run: node ai/js/example.js
import { ask, askDetailed, askJSON } from './ai.js';

// 1. Simplest call
console.log(await ask('Give me one hackathon idea about clean cities, in one sentence.'));

// 2. With a system prompt + see which provider answered
const r = await askDetailed('Explain what an MVP is to a first-year student.', {
  system: 'You are a friendly hackathon mentor. Answer in 3 short sentences.',
});
console.log(`\n[${r.provider}${r.cached ? ', cached' : ''}${r.demo ? ', DEMO' : ''}]\n${r.text}`);

// 3. Structured JSON for your UI
const ideas = await askJSON(
  'Return JSON {"ideas":[{"title":"","problem":"","solution":""}]} with 2 hackathon ideas about education.',
);
console.log('\n', ideas);

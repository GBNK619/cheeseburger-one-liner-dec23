// One-Line Cheeseburger Recipe
// A McDonald's-style cheeseburger, the whole recipe in a single line of
// at most 160 characters: bun, beef, cheese, pickles, onion, ketchup,
// mustard — with amounts and timing so it actually cooks.
import fs from 'node:fs';
import path from 'node:path';

const ENTRY =
  'Toast soft bun; smash 45g beef thin, salt, sear 90s/side; melt American cheese atop, add 2 pickles, minced onion, ketchup + mustard, close, wrap 1 min, devour.';

const MAX_CHARS = 160;

if (ENTRY.includes('\n') || ENTRY.includes('\r')) {
  throw new Error('Entry must be exactly one line');
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}
for (const required of ['bun', 'beef', 'cheese', 'pickle', 'onion', 'ketchup', 'mustard']) {
  if (!ENTRY.toLowerCase().includes(required)) {
    throw new Error(`Entry is missing: ${required}`);
  }
}

// A recipe, not a shopping list: it must carry an amount and a timing.
if (!/\d+g/.test(ENTRY) || !/\d+s/.test(ENTRY)) {
  throw new Error('Entry must include a gram amount and a seconds timing');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), ENTRY + '\n');
console.log(ENTRY);
console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);

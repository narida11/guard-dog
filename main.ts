// World's Worst Guard Dog: The Snack Heist
// make.fun one-line entry (Node 22, standard library only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  'He traded the burglar our TV for one (1) sausage, then fell asleep ' +
  'guarding the empty spot where the TV used to be.';

// Guard the one-line cap so a future edit cannot invalidate the entry.
if (entry.length > 160) throw new Error(`entry too long: ${entry.length}`);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log(entry);

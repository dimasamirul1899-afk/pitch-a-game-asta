import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Alibi Architect: Tell guards how you robbed the bank; it rebuilds to match your lies. Now pull off the heist you just confessed.';
if ([...entry].length < 1 || [...entry].length > 140 || /[\r\n]/u.test(entry) || !entry.trim()) {
  throw new Error('Entry must be one nonblank line of 1 to 140 characters.');
}
const outputDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');

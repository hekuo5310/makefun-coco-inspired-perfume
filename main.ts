// Coco Mademoiselle inspired perfume recipe entry.
// Writes the recipe to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  'Mademoiselle-inspired spray (10 ml): in a dark glass atomizer add 7 ml',
  "perfumer's alcohol (or 190-proof vodka), then drops of essential/fragrance",
  'oil — bergamot 12, sweet orange 8, jasmine 10, rose 8, lychee fragrance 4,',
  'patchouli 6, vetiver 2, vanilla 4, white musk fragrance oil 6. Cap, shake',
  '30 seconds, rest in a dark cupboard 7 days, shaking daily; top up with',
  'alcohol if needed. Patch-test first; inspired-by only, not the original formula.',
];
const entry = parts.join(' ').trim();

if ([...entry].length > 800) {
  throw new Error('entry exceeds the 800 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');

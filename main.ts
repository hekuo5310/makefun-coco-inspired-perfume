// The Coco Mademoiselle Copycat Perfume Recipe Contest — make.fun entry (u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186).
// Writes the entry text (446 characters, cap 800) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Mademoiselle-inspired spray (10 ml): in a dark glass atomizer add 7 ml perfumer's alcohol (or 190-proof vodka), then drops of essential/fragrance oil \u2014 bergamot 12, sweet orange 8, jasmine 10, rose 8, lychee fragrance 4, patchouli 6, vetiver 2, vanilla 4, white musk fragrance oil 6. Cap, shake 30 seconds, rest in a dark cupboard 7 days, shaking daily; top up with alcohol if needed. Patch-test first; inspired-by only, not the original formula.";

if ([...ENTRY].length > 800) throw new Error("entry over 800 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");

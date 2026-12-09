// How to Make Madam Moiselle Perfume — make.fun entry (Node 22, standard library only).
// Writes a single line — a short DIY recipe for a Madam Moiselle-inspired perfume —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Madam Moiselle-inspired DIY: 10 drops jasmine, 6 drops rose, 4 drops patchouli, 2 drops vanilla in 30 ml jojoba oil — shake, rest 48 hours, dab on wrists.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate requires 1-280 characters in one short recipe; fail loudly
// instead of submitting an invalid entry.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${charCount}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');

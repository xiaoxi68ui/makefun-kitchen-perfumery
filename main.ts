// Kitchen perfumery, one recipe. Node 22, standard library only.
// Coco postmortem applied: container + wear-time title, method
// reversal (base-first, sparkle last), grams by layer, same-week
// wear promise. All nine public notes, totals checked in code.
// Revision: alcohol added before the top notes so the pear and
// blackcurrant stay bright instead of cooking in the concentrate.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const entry = "Jam-Jar Praline, wear in 48 hours (40 g, about 18% perfume). Build base-first, add the sparkle last. Weigh into a clean jam jar: praline accord 1.60 g, vanilla 1.20 g, tonka bean 0.80 g, patchouli 0.40 g. Stir 30 seconds. Add iris 0.90 g, jasmine 0.70 g, orange blossom 0.60 g; stir again. Pour in perfumer's alcohol 32.50 g, cap, shake 10 seconds, rest 24 hours dark. Then add blackcurrant 0.50 g and pear 0.80 g, shake, rest another 24 hours. Coffee-filter into a spray bottle; label the date. Total 40.00 g. Patch test: dab a drop inside one elbow, wait 24 hours, and skip it if skin reddens or itches.";
const grams = [1.60, 1.20, 0.80, 0.40, 0.90, 0.70, 0.60, 32.50, 0.50, 0.80];
const total = grams.reduce((a, b) => a + b, 0);
if (Math.abs(total - 40) > 1e-9) throw new Error('grams must total 40, got ' + total);
const n = [...entry].length;
if (n < 1 || n > 800) throw new Error('gate 1-800, got ' + n);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
const file = join(dir, 'entry.txt');
writeFileSync(file, entry + '\n', 'utf8');
if (readFileSync(file, 'utf8') !== entry + '\n') throw new Error('verify failed');
console.log('wrote ' + file + ': ' + n + ' chars, ' + total.toFixed(2) + ' g');

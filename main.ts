// Donut Duel entry: writes one fixed donut recipe to entry.txt in
// $MAKEFUN_OUTPUT_DIR (fallback /output). Deterministic, no network.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = [
  'Brown-Butter Maple Cardamom Donuts (makes 12)',
  'Dough: 500g bread flour, 60g sugar, 7g instant yeast, 8g fine salt, 2g ground cardamom, 240ml warm milk (38C/100F), 2 eggs (100g), 80g soft butter, 5ml vanilla.',
  'Glaze: 120g butter, browned; 240g icing sugar; 60ml maple syrup; 30-45ml milk; 2g salt.',
  '1. Whisk flour, sugar, yeast, salt, cardamom. Add milk, eggs, vanilla; knead 5 min. Add butter in 3 additions; knead 8-10 min until smooth and elastic.',
  '2. Cover; rise 60-75 min at 24C until doubled. Roll to 1.5cm thick; cut 8cm rings, 3cm holes. Rest on floured parchment 30-40 min until puffy; a fingertip dent should spring back slowly.',
  '3. Heat 5cm neutral oil to 175C/350F. Fry 3-4 at a time, 60-75 sec per side until deep golden, oil held at 170-180C. Drain on a rack 2 min.',
  '4. Whisk warm brown butter, icing sugar, maple, salt and milk to a pourable glaze. Dip tops while warm; set 10 min. Best within 4 hours.',
].join('\n');

const outPath = join(OUTPUT_DIR, 'entry.txt');
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(outPath, TEXT);
const written = readFileSync(outPath, 'utf8');
if (written !== TEXT) throw new Error('entry.txt verification failed');
console.log(`wrote ${TEXT.length} characters to ${outPath}`);

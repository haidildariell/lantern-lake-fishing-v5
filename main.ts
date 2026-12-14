// Lantern Lake — Dusk Fishing v5: hand-in program.
// Copies game/ and screenshots/ to the output directory and writes dossier.json
// with the kit's buildDossier, exactly as the competition requires.
import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const part of ['game', 'screenshots']) {
  const src = join(here, part);
  if (!existsSync(src)) throw new Error('missing ' + part + '/ in repository');
  cpSync(src, join(out, part), { recursive: true });
}
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('Lantern Lake v5 handed in: game/, screenshots/, dossier.json -> ' + out);

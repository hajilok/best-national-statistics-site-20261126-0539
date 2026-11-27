// Entrypoint for best-national-statistics-site-20261126-0539 (Node 22, standard library only).
// Copies the static site in app/ and browser renders in screenshots/ to MAKEFUN_OUTPUT_DIR (or /output)
// and emits dossier.json using the kit's unmodified vendor/makefun-frontend.ts library.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

function copyTreeClean(src: string, dest: string): void {
  if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
  mkdirSync(dest, { recursive: true });
  if (existsSync(src)) cpSync(src, dest, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTreeClean(join(repoRoot, 'app'), join(outDir, 'app'));
copyTreeClean(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'));

const dossierBytes = buildDossier(outDir, DOSSIER_CAPS);
writeFileSync(join(outDir, 'dossier.json'), dossierBytes);

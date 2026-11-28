// Boreal Ledger entrypoint for best-national-statistics-site-20261126-0539.
// Runs on Node 22 with the standard library only. It takes the static site
// in app/ and the screenshots in screenshots/, copies both into the output
// directory, and writes dossier.json through the kit's vendored frontend
// library (vendor/makefun-frontend.ts), which main.ts itself never edits.

import { existsSync, cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join as joinPath } from 'node:path';
import { fileURLToPath as urlToPath } from 'node:url';
import { buildDossier as makeDossier } from './vendor/makefun-frontend.ts';

// Where the repository lives on disk, and where the graded output goes.
const root = urlToPath(new URL('./', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps the dossier builder enforces on the handed-in entry.
const dossierLimits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function mirrorClean(fromDir, toDir) {
  if (existsSync(toDir)) {
    rmSync(toDir, { recursive: true, force: true });
  }
  mkdirSync(toDir, { recursive: true });
  if (existsSync(fromDir)) {
    cpSync(fromDir, toDir, { recursive: true });
  }
}

mkdirSync(outputDir, { recursive: true });
mirrorClean(joinPath(root, 'app'), joinPath(outputDir, 'app'));
mirrorClean(joinPath(root, 'screenshots'), joinPath(outputDir, 'screenshots'));

const dossierText = makeDossier(outputDir, dossierLimits);
writeFileSync(joinPath(outputDir, 'dossier.json'), dossierText);

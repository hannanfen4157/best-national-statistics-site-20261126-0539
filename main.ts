// main.ts — hand-in program for the Kavaria national statistics site
// (competition best-national-statistics-site-20261126-0539).
//
// Node 22, standard library only. It copies this repository's app/ and
// screenshots/ beside it into the output directory and writes
// dossier.json there with buildDossier from vendor/makefun-frontend.ts,
// the vendored make.fun library, which must stay unchanged: the scorer
// rebuilds the dossier with its own copy and compares the two byte for
// byte. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output, so the local check is:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The run is deterministic: the same files in always produce the same
// dossier.json bytes out.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail fast with a clear message if the site itself is missing, rather
// than handing in an empty output directory.
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing beside main.ts; nothing to hand in');
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const dossierPath = join(out, 'dossier.json');
writeFileSync(
  dossierPath,
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Entry for make.fun's news-image-20261126 bounty.
// One image: the page in entry.png, drawn once with the browser and committed as a file.
// The grader runs this twice in a sealed container with no network, so the program only
// copies those exact bytes to the output path it is given.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const target = join(outputDir, 'entry.png');

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

const written = statSync(target);
if (written.size === 0) throw new Error(`empty image at ${target}`);

// The World in One Day — Thursday 3 December 2026
// make.fun news-image-20261203 entrypoint.
//
// The front page is drawn ahead of time from page.html (see render.mjs)
// and stored in this repository as entry.png. This program copies that
// image to the path the grader reads, so both grading runs produce
// exactly the same bytes. No network, Node standard library only.
//
// The output directory comes from MAKEFUN_OUTPUT_DIR when set,
// otherwise /output.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const imagePath = join(repoRoot, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = join(outDir, 'entry.png');

// The bounty gate: a whole PNG of at most 1024x1024 and at most 1 MiB.
const MAX_BYTES = 1048576;
const MAX_DIM = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function checkPng(bytes: Buffer, where: string): void {
  if (bytes.length > MAX_BYTES) {
    throw new Error(`${where}: ${bytes.length} bytes exceeds the 1 MiB cap`);
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      throw new Error(`${where}: missing PNG signature at byte ${i}`);
    }
  }
  // IHDR is the first chunk: width and height are big-endian at 16 and 20.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > MAX_DIM || height > MAX_DIM) {
    throw new Error(`${where}: ${width}x${height} exceeds ${MAX_DIM}x${MAX_DIM}`);
  }
}

if (!existsSync(imagePath)) {
  throw new Error(`entry image missing — expected entry.png at: ${imagePath}`);
}

const source = readFileSync(imagePath);
checkPng(source, 'repository entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(imagePath, outPath);

const copied = readFileSync(outPath);
checkPng(copied, 'copied entry.png');
if (!copied.equals(source)) {
  throw new Error('copied entry image does not match the repository image');
}

console.log(`entry.png written to ${outPath} (${copied.length} bytes)`);

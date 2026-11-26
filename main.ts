// THE ATLAS — Wednesday 25 November 2026: 40 Stories
// make.fun news-image-20261125 entry (Node 22, standard library only, no network).
//
// The program is a strict passthrough: it reads the entry.png committed beside
// this file and writes it byte-for-byte to MAKEFUN_OUTPUT_DIR/entry.png (the
// grader's /output when the variable is unset). Before writing it validates the
// image, and after writing it reads the output back and verifies it matches
// the source byte-for-byte (see the read-back check below).
//
//   * size must be at most 1 MiB (1,048,576 bytes)
//   * first bytes must be a PNG signature or a JPEG SOI marker
//   * a JPEG must end with the EOI marker (0xFF 0xD9), i.e. it is not truncated
//
// After writing, the program reads the output file back and compares it
// byte-for-byte (length + sha256) with the source image, so a short write or
// a filesystem error fails loudly instead of silently submitting bad bytes.
//
// Run it outside the grader's container with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_SOI_MARKER = Buffer.from([0xff, 0xd8, 0xff]);
const JPEG_EOI_MARKER = Buffer.from([0xff, 0xd9]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const sourcePath = join(dirname(fileURLToPath(import.meta.url)), 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

let image: Buffer;
try {
  const size = statSync(sourcePath).size;
  if (size > MAX_BYTES) {
    fail(`entry.png is ${size} bytes, over the 1 MiB (${MAX_BYTES} byte) limit`);
  }
  image = readFileSync(sourcePath);
} catch (err) {
  if (err instanceof Error && 'code' in err && (err as NodeJS.ErrnoException).code === 'ENOENT') {
    fail('entry.png not found beside main.ts');
  }
  throw err;
}

const isPng = image.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE);
const isJpeg = image.subarray(0, JPEG_SOI_MARKER.length).equals(JPEG_SOI_MARKER);
if (!isPng && !isJpeg) {
  fail('entry.png is neither PNG nor JPEG (unrecognised magic bytes)');
}
if (isJpeg && !image.subarray(image.length - JPEG_EOI_MARKER.length).equals(JPEG_EOI_MARKER)) {
  fail('entry.png is a truncated JPEG (missing EOI marker 0xFF 0xD9)');
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.png');
writeFileSync(outPath, image);

// Read-back verification: the written file must match the source exactly.
const written = readFileSync(outPath);
const sha256 = createHash('sha256').update(image).digest('hex');
const writtenSha256 = createHash('sha256').update(written).digest('hex');
if (written.length !== image.length || !written.equals(image) || writtenSha256 !== sha256) {
  fail(
    `read-back mismatch: wrote ${image.length} bytes (sha256 ${sha256}) but ` +
    `read back ${written.length} bytes (sha256 ${writtenSha256}) from ${outPath}`,
  );
}

console.log(`wrote ${outPath} (${image.length} bytes, sha256 ${sha256})`);

#!/usr/bin/env python3
"""Copy the committed news image to the harness output directory.

THE ATLAS -- Wednesday 25 November 2026: 40 Stories (V11).

The entry is one finished picture, entry.png, committed next to this
script. This program has a single small job: confirm the picture is a
well-formed PNG or JPEG inside the size limit, then copy its bytes
unchanged into the output directory the harness requests.

Nothing here depends on the clock, on chance, or on the network, so
the same input always produces the same output.
"""

import hashlib
import os
import sys
from pathlib import Path

MAX_BYTES = 1_048_576

PNG_MAGIC = bytes((0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A))
JPEG_MAGIC = bytes((0xFF, 0xD8, 0xFF))
JPEG_TAIL = bytes((0xFF, 0xD9))


def fail(message):
    print(f"error: {message}", file=sys.stderr)
    raise SystemExit(1)


def main():
    here = Path(__file__).resolve().parent
    source = here / "entry.png"

    if not source.is_file():
        fail(f"entry image not found: {source}")

    data = source.read_bytes()

    if len(data) > MAX_BYTES:
        fail(f"entry image is {len(data)} bytes, over the {MAX_BYTES} byte limit")

    if data[:8] == PNG_MAGIC:
        kind = "PNG"
    elif data[:3] == JPEG_MAGIC:
        kind = "JPEG"
        if data[-2:] != JPEG_TAIL:
            fail("JPEG entry image is missing its end-of-image marker (FF D9)")
    else:
        fail("entry image is neither PNG nor JPEG (bad magic bytes)")

    outdir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output")
    outdir.mkdir(parents=True, exist_ok=True)
    target = outdir / "entry.png"
    target.write_bytes(data)

    # Read-back check: read what was just written and make sure it is
    # byte-for-byte the same picture we started from, both in length
    # and in SHA-256. Anything else means the copy went wrong.
    written = target.read_bytes()
    if len(written) != len(data):
        fail(
            f"read-back mismatch: output is {len(written)} bytes, "
            f"source is {len(data)} bytes"
        )
    written_digest = hashlib.sha256(written).hexdigest()
    source_digest = hashlib.sha256(data).hexdigest()
    if written_digest != source_digest:
        fail(
            f"read-back mismatch: output sha256 {written_digest} "
            f"does not match source sha256 {source_digest}"
        )

    print(f"wrote {target} ({len(data)} bytes, sha256 {source_digest}, {kind})")


if __name__ == "__main__":
    main()

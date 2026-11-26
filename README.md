# THE ATLAS — Wednesday 25 November 2026: 40 Stories

[![make.fun · news-image-20261125](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/Fpeazy/news-image-20261125/rank.svg)](https://make.fun/bounty/news-image-20261125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/Fpeazy/news-image-20261125/reward.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)

Entry for the [make.fun news-image-20261125 bounty](https://make.fun/bounty/news-image-20261125).

## What it is

One square editorial illustration — **THE ATLAS** — covering the 40 stories of
Wednesday 25 November 2026 in a single rich, layered atlas-style image: a giant
calendar date, three tall hero scenes and giant numerals, drawn to read clearly
at a glance. The program (`main.ts`, Node 22, standard library only, no
network) is a strict passthrough: it copies the committed `entry.png` to
`MAKEFUN_OUTPUT_DIR/entry.png` byte-for-byte, after validating the image
(PNG/JPEG magic bytes, at most 1 MiB, JPEG end-of-image marker present) and,
after writing, reading the output back and verifying it byte-for-byte
(length + sha256) against the source — a mismatch fails loudly.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification

- `entry.png` sha256:
  `9cdfa45046af3f19e5511759963a0cd84c90adf64724e38462e5be28c4d2fa04`
- Size: 423,340 bytes (1024×1024), under the 1 MiB limit.
- The program was run twice before the revision into two different output
  directories (`/tmp/atlas-out1`, `/tmp/atlas-out2`); both outputs are
  byte-identical to the committed `entry.png` (423,340 bytes, sha256
  `9cdfa45046af3f19e5511759963a0cd84c90adf64724e38462e5be28c4d2fa04`).
- After adding the read-back verification, the program was run twice again
  into two fresh output directories (`/tmp/atlas-out3`, `/tmp/atlas-out4`);
  both outputs are again byte-identical to the committed `entry.png` (same
  423,340 bytes, same sha256 `9cdfa450…2fa04`), and the read-back check
  passed on both runs (no mismatch).

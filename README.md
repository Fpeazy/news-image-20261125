# THE ATLAS — Wednesday 25 November 2026: 40 Stories

[![make.fun bounty](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/Fpeazy/news-image-20261125/rank.svg)](https://make.fun/bounty/news-image-20261125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/Fpeazy/news-image-20261125/reward.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)

## What this is

One picture that sums up the world's news on Wednesday 25 November 2026.
Forty stories, gathered into a single atlas-style page: the headlines that
shaped the day, laid out so a reader can take in the whole planet at a
glance and then linger on any single story.

The image itself is the entry. Everything else in this repository exists
to carry that image, unchanged, from the commit into the judging harness.

## Files

- `entry.png` — the entry image (V11), 1024×1024.
- `main.py` — the entrypoint. It checks the image and copies it to the
  output directory, byte for byte.
- `LICENSE` — licence for this repository.

## Running it

```sh
python3 main.py
```

That copies `entry.png` into `/output/entry.png`. To send the image
somewhere else instead, set the output directory first:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/my-output python3 main.py
```

The program needs nothing beyond Python 3.13 and its standard library —
no extra packages, no network access, no clock, no randomness. The same
input always gives the same output.

Before copying, the program checks that the image is really there, is a
regular file, stays under 1,048,576 bytes, and is a genuine PNG or JPEG
(PNG by its eight-byte signature, JPEG by its three-byte signature plus
its end-of-image marker). After copying, it reads the output back and
compares both its length and its SHA-256 against the source; any mismatch
is reported as an error and the program exits non-zero. On success it
prints one line with the output path, the byte count, and the SHA-256.

## Verification

The committed image can be checked directly:

- SHA-256: `9cdfa45046af3f19e5511759963a0cd84c90adf64724e38462e5be28c4d2fa04`
- Size: 423,340 bytes
- Dimensions: 1024×1024

The program was run twice, into two different output directories, and
both outputs came back byte-identical to the committed image, confirmed
by the built-in read-back check (matching length and SHA-256 each time).

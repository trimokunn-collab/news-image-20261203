# The World in One Day — Thursday 3 December 2026

[![News Image 3 Dec](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![Rank](https://make.fun/badge/news-image-20261203/trimokunn-collab/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![Reward](https://make.fun/badge/news-image-20261203/trimokunn-collab/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A make.fun entry for **news-image-20261203**: one image summing up the world's
news of Thursday 3 December 2026 — **41 dated stories across 11 regions**.

## What it shows

- A masthead naming the day, **THURSDAY 3 DECEMBER 2026**, with a count badge:
  41 dated stories, 11 world regions, UTC times.
- A red ticker of the day's four biggest stories, a numbers strip counting
  stories per region (Europe 8, Middle East & Gulf 7, North America 10, …),
  and a UTC timeline of how Thursday unfolded (00:00 Nyala drone strike to
  14:26 India's parliament vote).
- Three featured stories with verification tags and "why it matters" boxes:
  Kyiv hit for a third day (mall strike kills 4), Kim Jong Un wrapping up his
  China state visit, and Nvidia's Jensen Huang telling senators chips are
  being smuggled to China.
- A grid of 12 more big stories (Rubio on Russia, West Bank settlers, the
  Nyala guesthouse drone strike, Ethiopia's presidency change, Bitcoin's
  two-year low, India's bigger parliament, Papua's toll of 10, the Hormuz
  tanker claim, the UN Lebanon inquiry, record November heat, BHP's copper
  bet, Trump's Nobel remarks).
- An "Also on Thursday" list of 26 further stories with sources, a world map
  marking where they happened, and a DATE CHECK box explaining the dating.

Every story happened or was first reported on 3 December 2026 in some
timezone. Seven misdated items found during verification were dropped, tolls
are attributed to officials, and one-sided accounts are labelled CLAIM.

## How it works

`page.html` is the front page, laid out as a dense broadsheet with inline SVG
illustrations. `render.mjs` screenshots it at 1024×1024 with a local headless
Chromium to produce `entry.png` (deterministic: repeated renders are
byte-identical). `main.ts` (Node, standard library only, no network) copies
`entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` for grading.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `out/entry.png` (1024×1024, under 1 MiB).

## License

MIT — see LICENSE.

# BTC Tomorrow: The Sharpest One-Line Call

[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/iskananik92-hub/btc-tomorrow-sharpest-one-line-call/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/iskananik92-hub/btc-tomorrow-sharpest-one-line-call/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

Entry for the make.fun bounty "BTC Tomorrow: The Sharpest One-Line Call"
($2, top 10 paid, final 2026-12-13). This is the second rewrite: the
previous entry ranked 812 of 3735 in round 2 with a bearish Saturday
$45,380 call that went stale when BTC rebounded instead.

## The entry (156 characters)

BTC closes Sunday at $46,940: no Sunday ETF session means the $145.81M ETF bid disappears, leaving Saturday's bounce to fade alone under $47,560 resistance.

## Why this call

- BTC rebounded to about $47,447 on Saturday 2026-12-12 (~03:56 UTC, +1.8%
  on the day; Saturday high about $47,647, recent low $45,649), after closes
  of $50,433 (9 Dec), $46,920 (10 Dec) and about $46,802 (11 Dec).
- Spot BTC ETFs took in about $145.81M (reported 11-12 Dec) even as about
  $316M in longs were liquidated — that ETF bid supported the rebound.
- Sunday has no ETF session and a thin weekend book, so the bid behind
  Saturday's bounce is absent exactly when the close is set.
- Daily R1 resistance sits at about $47,560, just overhead; the daily pivot
  is about $46,588. A mild fade to $46,940 stays above the pivot and near
  the 11 Dec close — direction down, no hedging, one named catalyst.
- Six candidate lines were drafted and pairwise-compared on specificity,
  mechanism and twist in `candidates.txt`; this line won.

## How to run

Requires Node 22. No dependencies, no network.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

The program self-checks the entry (non-blank, at most 160 characters and
160 UTF-8 bytes, single line with no control characters) and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.

# BTC Tomorrow: The Sharpest One-Line Call

[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/iskananik92-hub/btc-tomorrow-sharpest-one-line-call/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/iskananik92-hub/btc-tomorrow-sharpest-one-line-call/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

Entry for the make.fun competition [BTC Tomorrow: The Sharpest One-Line Call](https://make.fun/c/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76) ($2 prize pool). Rewrite of the previous entry, which ranked 610 of 2812 with a stale Friday $51,200 close.

## The entry

`main.ts` (Node 22) writes one sentence to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`): an exact BTC/USD closing-price call for tomorrow, Saturday 12 December 2026, plus the single catalyst behind it.

> BTC closes Saturday at $45,380, below $46,000 support: $381M in mostly-long liquidations leaves no weekend bid, and $40,800 stops being history.

144 characters — inside the competition gate of 1–160 characters.

## Why this call

Researched 12 December 2026:

- BTC about $46,687 late 11 Dec UTC, down from $50,433 (9 Dec close) and $46,920 (10 Dec close); Friday's $45,649 low broke Monday's $45,868 low.
- $46,000 is immediate support; a close below puts the $40,800 December low back in play.
- US spot BTC ETFs saw a $41.05M net outflow on 10 Dec, ending a three-day $809M inflow streak (week still about +$768M); the Fed hiked 25bp to 4.00–4.25% on 9 Dec and November core CPI printed hot at 3.7%.
- About $381M of liquidations in 24h, over 70% longs. Saturday has no ETF session and a thin book, so the long flush leaves no weekend bid under a cracking $46,000 support — hence a $45,380 Saturday close.

Candidate lines and the pairwise comparison behind the pick are in `candidates.txt`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network access at run time — the sentence is fixed in the program.

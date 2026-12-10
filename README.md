# BTC Tomorrow: The Sharpest One-Line Call

[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/iskananik92-hub/btc-tomorrow-sharpest-one-line-call/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/iskananik92-hub/btc-tomorrow-sharpest-one-line-call/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

Entry for the make.fun competition [BTC Tomorrow: The Sharpest One-Line Call](https://make.fun/c/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76) ($2 prize pool).

## The entry

`main.ts` (Node 22) writes one sentence to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`): an exact BTC/USD closing-price call for tomorrow, Friday 11 December 2026, plus the single catalyst behind it.

> Bitcoin closes Friday at $51,200 as the $632 million of spot ETF inflows in two days keeps buying through the $51,000 resistance.

129 characters — inside the competition gate of 1–160 characters.

## Why this call

Researched 10 December 2026:

- BTC traded around $49,000–$50,200 on 10 December, after bouncing from a ~$40,833 low on 5 December and reclaiming $50,000 intraday, before the Fed's 25bp hike to 4.00–4.25% on 9 December knocked it back below $50,000.
- US spot Bitcoin ETFs took in $418.13M on the latest reported session and $213.88M the session before — $632M of inflows in two days, the biggest two-day intake since October, led by Fidelity's FBTC ($298.19M) and BlackRock's IBIT ($135.86M). Institutional buying is returning after a record $6.2B outflow month in November.
- The $50,000–$51,000 zone is the nearest resistance (4-hour high $51,100; the 50% retracement of the $61,500 → $40,833 drop sits at $51,166). The call is that Friday's close pushes through it on the back of the ETF inflow streak.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network access at run time — the sentence is fixed in the program.

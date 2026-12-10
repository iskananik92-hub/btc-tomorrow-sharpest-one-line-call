// BTC Tomorrow: The Sharpest One-Line Call
// make.fun competition: u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
//
// Writes one sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt):
// an exact BTC/USD closing-price call for tomorrow, Friday 11 December 2026,
// plus the single macro/on-chain catalyst behind it.
//
// Research behind the call (10 December 2026):
// - BTC traded around $49,000-$50,200 on 10 December, after bouncing from a
//   ~$40,833 low on 5 December and reclaiming $50,000 intraday before the
//   Fed's 25bp hike to 4.00-4.25% on 9 December knocked it back below $50,000.
// - US spot Bitcoin ETFs took in $418.13M on the latest reported session and
//   $213.88M the session before: $632M of inflows in two days, the biggest
//   two-day intake since October, led by Fidelity's FBTC ($298.19M) and
//   BlackRock's IBIT ($135.86M) — institutional buying returning after a
//   record $6.2B November outflow month.
// - The $50,000-$51,000 zone is the nearest resistance (4-hour high $51,100;
//   50% retracement of the $61,500 -> $40,833 drop sits at $51,166).
//
// The call: Friday's close pushes through that resistance on the back of the
// ETF inflow streak, closing at $51,200.

const ENTRY =
  "Bitcoin closes Friday at $51,200 as the $632 million of spot ETF inflows in two days keeps buying through the $51,000 resistance.";

// Self-check against the competition gate: 1-160 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const { mkdirSync, writeFileSync } = await import("node:fs");
const { join } = await import("node:path");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);

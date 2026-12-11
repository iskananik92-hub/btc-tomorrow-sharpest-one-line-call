// BTC Tomorrow: The Sharpest One-Line Call (rewrite)
// make.fun competition: u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
//
// Writes one sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt):
// an exact BTC/USD closing-price call for tomorrow, Saturday 12 December 2026,
// plus the single catalyst behind it.
//
// Why this call (researched 2026-12-12 WIB; previous entry ranked 610 of 2812
// with a stale Friday $51,200 close):
// - BTC about $46,687 late 11 Dec UTC, down from $50,433 (9 Dec close) and
//   $46,920 (10 Dec close); Friday's $45,649 low broke Monday's $45,868 low.
// - $46,000 is immediate support; a close below puts the $40,800 December low
//   back in play.
// - US spot BTC ETFs saw a $41.05M net outflow on 10 Dec, ending a three-day
//   $809M inflow streak (week still about +$768M); the Fed hiked 25bp to
//   4.00-4.25% on 9 Dec and November core CPI printed hot at 3.7%.
// - About $381M of liquidations in 24h, over 70% longs: the long flush leaves
//   no weekend bid under a cracking $46,000 support.
//
// The call: Saturday closes at $45,380, below $46,000 support.

// Research snapshot, 11-12 Dec 2026 (facts behind the call, checked 12 Dec WIB):
// - BTC about $46,687 late 11 Dec UTC, after a $45,649 Friday low.
// - $46,000 is the immediate support the call expects to fail on Saturday.
// - About $381M liquidated in 24h, mostly longs, so the flush leaves no
//   weekend bid to defend that support.
// - $40,800 is the December low that comes back into view below $46,000.
// Hence the exact call below: a $45,380 Saturday close, under support.
const ENTRY =
  "BTC closes Saturday at $45,380, below $46,000 support: $381M in mostly-long liquidations leaves no weekend bid, and $40,800 stops being history.";

// Self-check against the competition gate: 1-160 UTF-8 characters, not only
// whitespace, and a single line with no newline or control characters (a
// stray control character could corrupt entry.txt or be counted differently
// by the grader than by String.length). Also verify the UTF-8 byte length:
// for this pure-ASCII entry it must equal the character count, and it must
// stay within the same 160 limit so multi-byte characters cannot smuggle
// an over-length entry past the character check.
const utf8ByteLength = new TextEncoder().encode(ENTRY).length;
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry fails the gate: ${ENTRY.length} characters (must be 1-160, non-blank)`,
  );
}
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  throw new Error(
    "Entry fails the gate: contains a newline or control character; " +
      "the entry must be a single printable line",
  );
}
if (utf8ByteLength > 160) {
  throw new Error(
    `Entry fails the gate: ${utf8ByteLength} UTF-8 bytes exceeds the 160 limit ` +
      `(${ENTRY.length} characters)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const { mkdirSync, writeFileSync } = await import("node:fs");
const { join } = await import("node:path");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `Wrote ${ENTRY.length}/160 characters (${utf8ByteLength} UTF-8 bytes) ` +
    `to ${join(outDir, "entry.txt")}`,
);

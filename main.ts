// BTC Tomorrow: The Sharpest One-Line Call (second rewrite)
// Competition: u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
//
// The call: BTC closes Sunday 13 December 2026 at $46,940.
// Why: BTC rebounded to about $47,447 on Saturday 2026-12-12 (~03:56 UTC,
// +1.8% on the day, Saturday high about $47,647) after spot BTC ETFs took in
// about $145.81M (reported 11-12 Dec) even as about $316M in longs were
// liquidated. That ETF bid does not exist on Sunday — there is no Sunday ETF
// session — so Saturday's bounce faces a thin weekend book with daily R1
// resistance at about $47,560 overhead and the daily pivot at about $46,588
// below. A mild fade to $46,940 (still above the pivot, near the 11 Dec
// close of about $46,802) fits that setup better than either a squeeze
// through R1 or a collapse.
//
// Why it replaces the previous entry: the first rewrite called a Saturday
// close at $45,380 on liquidation-driven weakness and ranked 812 of 3735 in
// round 2. BTC rebounded instead of breaking down, so that bearish Saturday
// line is stale. This line reprices for Sunday, names the flows figure and
// the missing Sunday ETF session as the single catalyst, and keeps the
// direction unambiguous: down from Saturday, capped under $47,560.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "BTC closes Sunday at $46,940: no Sunday ETF session means the $145.81M ETF bid disappears, leaving Saturday's bounce to fade alone under $47,560 resistance.";

function selfCheck(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const charCount: number = [...entry].length;
  if (charCount > 160) {
    throw new Error(`entry is ${charCount} characters, over the 160 limit`);
  }
  const byteCount: number = new TextEncoder().encode(entry).length;
  if (byteCount > 160) {
    throw new Error(`entry is ${byteCount} UTF-8 bytes, over the 160 limit`);
  }
  // Single line only: reject newlines and every other control character.
  if (/[\u0000-\u001F\u007F]/.test(entry)) {
    throw new Error("entry contains newline or control characters");
  }
}

selfCheck(ENTRY);

const envOutputDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir: string =
  envOutputDir !== undefined && envOutputDir.trim().length > 0
    ? envOutputDir
    : "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

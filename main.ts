// ETH Tomorrow: Sharpest Price Call Wins
// make.fun bounty u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
//
// Writes a single sharp ETH price call for the next trading day to
// /output/entry.txt. The call is grounded in the live ETH price fetched
// at build time (CoinGecko, 2026-12-09 02:59 UTC): $1,414.86, down 1.13%
// over the previous 24 hours. The entry runs offline in the grader
// sandbox, so the call is baked in here rather than fetched at runtime.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The call: one direction, one checkable catalyst, one exact
// invalidation level. Two sentences, well inside the 240-char cap.
const CALL =
  "ETH falls tomorrow: after a 1.13% slide to $1,414.86, net spot-ETH ETF " +
  "outflows push it toward $1,380. A daily close above $1,450 proves this call wrong.";

// The gate requires 1-240 UTF-8 characters, not only whitespace.
const chars = [...CALL].length;
if (chars < 1 || chars > 240 || CALL.trim().length === 0) {
  console.error(`Call is ${chars} characters; the gate needs 1-240.`);
  process.exit(1);
}

// A valid call needs all three parts the judge weighs: one direction,
// one catalyst, and one exact invalidation price. Refuse to write a
// call that is missing any of them instead of shipping a weak entry.
const hasDirection = /\b(falls?|rises?|drops?|climbs?|down|up)\b/i.test(CALL);
const hasCatalyst = /ETF outflows/i.test(CALL);
const invalidation = CALL.match(/\$[\d,]+(?:\.\d+)?/g) ?? [];
if (!hasDirection || !hasCatalyst || invalidation.length < 2) {
  console.error("Call is missing a direction, catalyst, or exact price level.");
  process.exit(1);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, CALL, "utf8");
console.log(`Wrote ${chars}-character ETH call to ${outPath}`);
console.log(CALL);

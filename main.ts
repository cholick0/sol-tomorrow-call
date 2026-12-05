// SOL Tomorrow: The Sharpest Call Wins — make.fun entry
// Writes one 1-2 sentence SOL price call to entry.txt in the output dir.
//
// Price basis, fetched 2026-12-05T10:15Z (re-checked 10:17Z, unchanged):
//   CoinGecko: SOL $57.18, -14.39% in 24h, 24h volume $9.23B (prior days
//     ~$1.5-2.3B; price held $70-72 for five days before the flush).
//   Coinbase: spot $57.155; 24h open $67.00, low $52.10, high $67.20.
//   Kraken: last $57.16; 24h low $53.00, high $68.36, 24h VWAP $60.30;
//     today's range $54.64-$58.05 — bouncing, but stalled under $58.
//   BTC -11.38% and ETH -9.04% in 24h: a broad risk-off flush, not SOL news.
//
// Thesis: a ~4x-volume capitulation flush to $52.10 with spot bids reclaiming
// $57 into thin weekend (Sunday) liquidity sets up short-covering toward the
// $60.30 VWAP magnet. Call: close near $61, range $59-$62. Invalidation is a
// checkable 4-hour close below $53.50, which would reopen the $52 low.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry =
  "SOL closes tomorrow near $61 (range $59-$62): today's -14% capitulation flush to $52.10 printed $9.2B volume, ~4x the prior week, and spot bids reclaiming $57 into thin weekend liquidity should squeeze shorts toward the $60.30 24h VWAP. Invalidation: a 4-hour close below $53.50.";

// Gate self-check (RULES.txt): UTF-8 text of 1-300 characters, not only
// whitespace; the judge brief also wants 1-2 sentences, a concrete SOL price
// for tomorrow and a named invalidation level. Fail loudly rather than write
// an entry the gate would refuse.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 300) throw new Error(`gate: ${chars} chars, want 1-300`);
  if (!/\S/.test(text)) throw new Error("gate: text is only whitespace");
  // Sentence ends are punctuation followed by whitespace or end-of-text, so
  // decimal points in prices ($60.30) do not count as sentence breaks.
  const sentences = text.match(/[.!?](?=\s|$)/g) ?? [];
  if (sentences.length > 2) throw new Error(`gate: ${sentences.length} sentences, want 1-2`);
  if (!/\$\d/.test(text)) throw new Error("gate: no concrete $ price");
  if (!/invalidation/i.test(text)) throw new Error("gate: no invalidation level");
  Buffer.from(text, "utf8"); // throws on non-encodable input
}

checkGate(entry);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${[...entry].length} chars) to ${outputDir}`);

// SOL Tomorrow: The Sharpest Call Wins — make.fun entry
// Writes one 1-2 sentence SOL price call to entry.txt in the output dir.
// Basis (fetched 2026-12-05T10:15Z): SOL $57.18, -14.39% in 24h (CoinGecko);
// Coinbase 24h low $52.10, Kraken 24h VWAP $60.30, 24h volume $9.2B vs
// ~$2.3B on prior days — a capitulation flush with a spot bid reclaiming $57.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry =
  "SOL closes tomorrow at $61: after a -14% capitulation flush to $52.10 on 4x normal volume ($9.2B vs ~$2.3B), spot bids reclaimed $57 and weekend short-covering should squeeze it back toward the $60.30 24h VWAP. Invalidation: a 4-hour close below $53.50, which reopens the $52 low.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outputDir}`);

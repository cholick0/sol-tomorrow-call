# SOL Tomorrow: The Sharpest Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/cholick0/sol-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/cholick0/sol-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

Entry for the [make.fun](https://make.fun) bounty "SOL Tomorrow: The Sharpest
Call Wins": a one-to-two-sentence Solana price call for tomorrow, with a market
thesis and a checkable invalidation level.

## What it does

`main.ts` (Node 22, standard library only) writes the call to `entry.txt` in
the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). The output
passes the bounty gate: UTF-8 text of 1–300 characters, not only whitespace.

## The call

Basis fetched 2026-12-05T10:15Z: SOL $57.18, −14.39% in 24h (CoinGecko);
Coinbase 24h low $52.10; Kraken 24h VWAP $60.30; 24h volume $9.2B vs ~$2.3B
on prior days. A capitulation flush on ~4x volume, a spot bid reclaiming $57,
and thin weekend liquidity set up a short-covering squeeze toward VWAP —
invalidated by a 4-hour close below $53.50.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

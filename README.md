# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/toirant/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4-repo/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/toirant/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4-repo/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4): the sharpest one-to-two-sentence call on ETH for the next trading day — one direction, one catalyst, one exact invalidation level.

## The call

> ETH falls tomorrow: after a 1.13% slide to $1,414.86, net spot-ETH ETF outflows push it toward $1,380. A daily close above $1,450 proves this call wrong.

- **Direction:** down, toward $1,380
- **Catalyst:** net spot-ETH ETF outflows (checkable in the next day's published flow data)
- **Invalidation:** a daily close above $1,450 — one exact price, no range

The call is grounded in the live ETH price fetched at build time from CoinGecko on 2026-12-09 02:59 UTC: **$1,414.86**, down 1.13% over the previous 24 hours.

## How it works

`main.ts` (Node 22+, no dependencies, no network at run time) writes the call to `/output/entry.txt` and validates it first: 1–240 characters, non-blank, and containing a direction, a catalyst, and exact price levels.

```sh
node main.ts
cat /output/entry.txt
```

Local grade: valid — 153 characters, gate passes, exit 0.

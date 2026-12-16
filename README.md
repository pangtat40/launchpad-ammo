# Launchpad Ammo

A token launchpad for a project or foundation operating launches, liquidity,
team revenue and token releases — built with the
[Ammora SDK](https://docs.ammora.org) (`@ammora-protocol/sdk` 0.4.3) for
**GIWA Sepolia** (chain 91342, auto-route).

**Live site:** https://pangtat40.github.io/launchpad-ammo/

![Launchpad Ammo desktop](docs/launchpad-desktop.png)

![Launchpad Ammo phone](docs/launchpad-phone.png)

## Live on GIWA Sepolia (testnet)

Launchpad Ammo registered its own Ammora Config and launched its first token
on GIWA Sepolia testnet. The site reads LAMO live from the chain (price,
reserves, graduation progress); other launches shown are labeled samples.

- Config **#212**, hash `0x32d0003792fb5e0fe43b5219a9108e6f78e0e25492e0f81bdb9d7baa8e2f7848`
  (registry `0x6d043014972b87406C4757a5f2d655A24e0b0aF9`, tx `0x135a1f4b71462bf6d81e83b42fbf546135d4d7e34e7dadb8e32ae53d41290fd1`)
- Economics: supply 1,000,000,000, decimals 9, 6.5 WETH net-quote-reserve
  graduation target, Concentrated destination, 1% trading fee split
  50/50 Creator/Partner, creation fee 0
- Token **LAMO** `0xdc4b14695845a0Cc741276176d3a24Ed0AAed0e3`,
  curve `0xBE9432B6c1a2aFC9961870C0804B0923f94a6537`
  (create tx `0xb76d546c2cc760f8e0538a158ad08d5c5a672f746c3bb83030c120da771887ad`,
  first buy 0.002 ETH tx `0xbab2fb3e3508f25e39216b3866d655bc52832f3e51e526908a064b361808d8ac`)

Testnet only — no real funds. Trading from this site is read-only quote
display; signing happens in the owner's wallet. The recorded incident
Config #6 remains blocked for new launches.

## What's inside

- Discovery feed: featured strip, market summary, search, stage/category
  filters, sorting, table/grid views
- Token detail: TradingView Lightweight Charts preview (candles/area/volume,
  sample data), research tabs, lifecycle terminal, demo trade panel with
  preview receipts (never submitted)
- Saved tokens, public creator profiles, guided creation with image
  upload (drag-drop/picker, thumbnail, replace/remove) and persistent drafts
- Portfolio/activity, creator desk, revenue, releases, liquidity, earn/Points
- Settings, getting started, help, policies, operator tools (branding,
  media/storage setup with honest Test connection, policy qualification,
  deployment readiness — Deploy locked until the owner chooses it)
- Preview scenario selector (visitor/holder/creator/recipient/operator);
  real wallet connection is separate
- Graduation: 6.5 WETH net-quote-reserve recommendation for new launches,
  Concentrated (0) and Compounding (1) destinations, truthful
  ReadyToMigrate (status 2) vs Migrated (status 3) states

## Run locally

Node 24 required.

```bash
npm run start:local
```

Installs locked dependencies if needed, starts the app and verifies its
health route, then prints the preview URL (default http://127.0.0.1:3000).

## Static DEMO build (GitHub Pages)

```bash
mv src/app/api /tmp/api-backup
STATIC_EXPORT=1 BASE_PATH=/launchpad-ammo DIST_DIR=.next-static npm run build
mv /tmp/api-backup src/app/api
```

The static build has no API routes; the client falls back to browser-local
storage and direct public RPC reads, still labeled DEMO.

## Stack

Next.js 16, React 19, strict TypeScript, viem 2.55.18,
@ammora-protocol/sdk 0.4.3, lightweight-charts 5.4.0.

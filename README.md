# Launchpad Ammo

A token launchpad for a project or foundation operating launches, liquidity,
team revenue and token releases — built with the
[Ammora SDK](https://docs.ammora.org) (`@ammora-protocol/sdk` 0.4.3) for
**GIWA Sepolia** (chain 91342, auto-route).

**Live DEMO:** https://pangtat40.github.io/launchpad-ammo/

![Launchpad Ammo desktop](docs/launchpad-desktop.png)

![Launchpad Ammo phone](docs/launchpad-phone.png)

## DEMO disclosure

The public site is a clearly labeled **DEMO**: fictional sample launches, no
financial transactions, no wallet signing. Drafts/saved/settings persist in
your browser (localStorage) on the static build, or in a local file store when
running the full local stack. The Operator page runs a real read-only GIWA
Sepolia RPC check (chain id + block number); live reads are never replaced
with sample data on failure.

Real token creation stays disabled until the owner reviews the economics
(supply, fees, recipients, locks), connects storage, and registers/confirms a
matching Config on GIWA Sepolia with their own wallet. See
[SETUP_REQUIRED.md](SETUP_REQUIRED.md). No addresses, recipients or Config IDs
are invented; the recorded incident Config #6 is blocked for new launches.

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

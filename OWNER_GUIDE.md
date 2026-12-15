# Launchpad Ammo — Owner Guide

## Open the website
The local preview runs at http://127.0.0.1:3000 while its session is alive.
It is DEMO mode: sample data, no financial transactions. The yellow DEMO badge is always visible.

## Restart (only if it stopped)
From `~/workspace/launchpad-ammo/app`: `npm run start:local`
This installs locked dependencies if needed, starts the site, and verifies its health route.
Drafts, settings, saved tokens and uploads in `data/` survive reload and restart.

## Click through
- **Discover**: search, stage/category filters, sort, Grid view / Table view. Click any token.
- **Token page**: chart timeframe (15M/1H/4H), Candles/Area, Volume; Overview/Research/Holders/Lifecycle tabs; trade panel records a preview receipt only ("Review buy preview").
- **Preview scenario** (top right): visitor / holder / creator / recipient / operator — fictional, no wallet needed. **Connect wallet** is separate and unavailable in DEMO.
- **Create**: guided draft with image upload (Choose image or drag-and-drop, Remove, retry keeps your text), live preview, **Save draft**. "Create on GIWA Sepolia" stays disabled until a reviewed Config is confirmed.
- **Portfolio**: holdings per scenario + activity/receipts. **Revenue / Releases / Liquidity / Earn**: sample state, real claims disabled in demo.
- **Operator**: branding (Save branding), Media and storage (**Test connection**), GIWA Sepolia read check (**Run read-only check**), policy qualification, Deployment (locked).
- **Settings**: display name, **Save settings**. Presentation only — never changes on-chain economics.

## Graduation in plain words
New launches recommend a 6.5 WETH target measured as the curve's net quote reserve.
Status 2 (ReadyToMigrate) means the target was reached; a separate migration transaction must still create the pool. Status 3 (Migrated) means the pool exists. The KILN incident token shows why reserves are checked before approval.

## What needs you next
1. Review economics: supply, graduation pool, liquidity reserves, fees, recipient wallets (SETUP_REQUIRED.md).
2. Connect storage (Cloudinary recommended) in Operator setup — never paste keys in chat.
3. Register/confirm the Config on GIWA Sepolia with your wallet.
4. Choose Deploy explicitly when ready; nothing deploys automatically.

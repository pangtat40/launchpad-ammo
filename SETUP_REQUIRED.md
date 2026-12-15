# Setup required (owner decisions — nothing invented)

State: LOCAL_REVIEW_READY + AWAITING_OWNER. DEMO works without credentials.

## Economics to review before any Config registration
- Token supply / decimals and curve segments (how much the curve can sell, price path)
- Graduation: 6.5 WETH net-quote-reserve proposal (raw 6500000000000000000, 18 decimals) — approve or change
- Destination per launch: Concentrated (0) and/or Compounding (1)
- Graduation pool liquidity reserves (base + quote held back; invariants in Operator → Policy qualification)
- Fees: launch/post-migration schedules, Creator/Partner split, creation fee
- Recipient wallets: Partner fee wallet, Partner LP wallet, leftover receiver, Config owner signer
- Locked allocations / vesting (lockedBaseVesting), LP locks
- Quote asset confirmation: WETH on GIWA Sepolia; wrapping path disclosure if native ETH accepted

## Connections
- Storage: Cloudinary account (recommended) connected server-side by operator; Test connection must pass with real upload/readback. Supabase/Pinata adapters not implemented.
- Wallet: Config owner wallet for registration; Creator wallet per launch. No private keys in chat/code.
- Hosting/provider + paid plan choice for final Deploy; costs approved by owner.

## Blocked until then
- Real token creation, trading, graduation, fee claims (disabled in DEMO, honest reasons shown)
- Incident Config #6 (registry 0x6d043014972b87406C4757a5f2d655A24e0b0aF9, hash 0x6048908774397e0691bb0e19f72dabb790eb0d892d6081d3622b39e7f738e667) blocked for new launches permanently in this app.

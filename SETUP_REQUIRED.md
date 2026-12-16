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

## Decided 2026-12-16 + preview evidence
- Wallet all roles: 0x0ee4f619c0Dd2634b2A2A9c8Bd22e78024e94792; supply 1,000,000,000; graduation 6.5 WETH net reserve; Concentrated; fee 1%, split 50/50; allocation 80% curve / 20% pool reserve / 0% lock; creation fee 0.
- tokenDecimals 9 (SDK assert: 6-9) APPROVED by user 2026-12-16 06:46 WIB. Raw supply 1e18 unchanged.
- Re-preview simulated OK 2026-12-16 (block 44033291): expected configId 212, configHash 0x32d0003792fb5e0fe43b5219a9108e6f78e0e25492e0f81bdb9d7baa8e2f7848, gas ~490,315 (≈0.00000049 ETH). Calldata + signing steps: ~/workspace/launchpad-ammo/config/ (create-config-calldata.txt, SIGNING.md).
- Wallet funded: 0.01 ETH on GIWA Sepolia — sufficient for registration gas. Awaiting user signature (createConfig, value 0).
- REGISTERED 2026-12-16: configId 212, hash 0x32d0003792fb5e0fe43b5219a9108e6f78e0e25492e0f81bdb9d7baa8e2f7848, tx 0x135a1f4b71462bf6d81e83b42fbf546135d4d7e34e7dadb8e32ae53d41290fd1 block 44036689, verified get(212) matches economics, enabled=true. Next: metadata storage (Cloudinary not connected; app upload is local-demo only) + first token inputs, then createLaunch(name,symbol,metadataURI,212) value 0 on factory 0x35353a2Dab7426EcCAe6f5FB267702a542ab68fA, user signs.

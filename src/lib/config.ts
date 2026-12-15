// Single editable brand/theme configuration for Launchpad Ammo.
export const brand = {
  name: "Launchpad Ammo",
  tagline: "Launches, liquidity, revenue and releases — one terminal.",
  logoMark: "◉",
  accent: "#e8b44a", // restrained vivid brass
  socials: [
    { label: "X", url: "" },
    { label: "Telegram", url: "" },
    { label: "Docs", url: "https://docs.ammora.org" },
  ],
};

export const chainProfile = {
  mode: "DEMO" as const,
  chainId: 91342,
  chainName: "GIWA Sepolia",
  generation: "auto-route",
  rpcUrl: "https://sepolia-rpc.giwa.io",
  sdk: "@ammora-protocol/sdk 0.4.3",
  quoteAsset: "WETH",
  quoteDecimals: 18,
};

// New-launch graduation recommendation (owner review required before registration).
export const graduationPolicy = {
  targetWeth: "6.5",
  migrationQuoteThresholdRaw: "6500000000000000000",
  measuredAs: "curve net quote reserve (not market cap, not volume, not creator payment)",
  destinations: [
    { value: 0, label: "Concentrated" },
    { value: 1, label: "Compounding" },
  ],
};

// GIWA Sepolia incident identity: blocked for new launches even if registry-enabled.
export const blockedConfig = {
  chainId: 91342,
  registry: "0x6d043014972b87406C4757a5f2d655A24e0b0aF9",
  configId: "6",
  configHash: "0x6048908774397e0691bb0e19f72dabb790eb0d892d6081d3622b39e7f738e667",
  reason:
    "Curve could sell all 1,000,000,000 base tokens while the destination pool still needed 333,333,333.342095747 base; KILN curve reached its 0.05 WETH target with 2 raw base units left (MigrationNotReady).",
};

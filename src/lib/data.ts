// Clearly labeled fictional DEMO sample data. Never live balances or receipts.
export type Stage = "curve" | "ready" | "migrated" | "incident";
export interface Token {
  id: string; name: string; symbol: string; creator: string; category: string;
  stage: Stage; status: 1 | 2 | 3; priceWeth: number; change24h: number;
  reserveWeth: number; targetWeth: number; trigger: "reserve" | "price";
  destination: "Concentrated" | "Compounding"; holders: number; volumeWeth: number;
  blurb: string; seed: number;
}
export const tokens: Token[] = [
  { id: "ammo", name: "Ammo Reserve", symbol: "AMMO", creator: "kiln-labs", category: "Infrastructure", stage: "curve", status: 1, priceWeth: 0.000412, change24h: 18.4, reserveWeth: 4.21, targetWeth: 6.5, trigger: "reserve", destination: "Concentrated", holders: 1284, volumeWeth: 96.2, blurb: "Reserve-backed launch tooling for foundations.", seed: 11 },
  { id: "harbor", name: "Harborlight", symbol: "HARBOR", creator: "harbor-dao", category: "RWA", stage: "curve", status: 1, priceWeth: 0.000187, change24h: 6.1, reserveWeth: 2.03, targetWeth: 6.5, trigger: "reserve", destination: "Compounding", holders: 642, volumeWeth: 31.7, blurb: "Port logistics credits, staged releases.", seed: 23 },
  { id: "quarry", name: "Quarry Stone", symbol: "QUARRY", creator: "kiln-labs", category: "Gaming", stage: "ready", status: 2, priceWeth: 0.000903, change24h: 42.9, reserveWeth: 6.5, targetWeth: 6.5, trigger: "reserve", destination: "Concentrated", holders: 3011, volumeWeth: 210.4, blurb: "Target reached — ReadyToMigrate, pool not created yet.", seed: 37 },
  { id: "orbit", name: "Orbit Post", symbol: "ORBIT", creator: "orbit-team", category: "Social", stage: "migrated", status: 3, priceWeth: 0.001204, change24h: -3.8, reserveWeth: 6.5, targetWeth: 6.5, trigger: "reserve", destination: "Compounding", holders: 5210, volumeWeth: 388.9, blurb: "Migrated; canonical pool verified (demo).", seed: 41 },
  { id: "kiln", name: "Kiln (incident record)", symbol: "KILN", creator: "unknown", category: "Incident", stage: "incident", status: 2, priceWeth: 0, change24h: 0, reserveWeth: 0.05, targetWeth: 0.05, trigger: "reserve", destination: "Concentrated", holders: 97, volumeWeth: 0.4, blurb: "TEST-profile incident: 0.05 WETH target reached, MigrationNotReady, no pool. Trading/migration unavailable; history readable.", seed: 53 },
  { id: "fern", name: "Fern Relay", symbol: "FERN", creator: "fern-collective", category: "DePIN", stage: "curve", status: 1, priceWeth: 0.000064, change24h: 11.2, reserveWeth: 0.88, targetWeth: 6.5, trigger: "price", destination: "Concentrated", holders: 389, volumeWeth: 12.3, blurb: "Price-triggered legacy policy (keeps its real trigger).", seed: 59 },
  { id: "basalt", name: "Basalt Vault", symbol: "BASALT", creator: "harbor-dao", category: "DeFi", stage: "migrated", status: 3, priceWeth: 0.002311, change24h: 4.4, reserveWeth: 6.5, targetWeth: 6.5, trigger: "reserve", destination: "Concentrated", holders: 7644, volumeWeth: 512.6, blurb: "Migrated concentrated pool (demo).", seed: 67 },
  { id: "lumen", name: "Lumen Grid", symbol: "LUMEN", creator: "orbit-team", category: "DePIN", stage: "curve", status: 1, priceWeth: 0.000298, change24h: 9.7, reserveWeth: 3.44, targetWeth: 6.5, trigger: "reserve", destination: "Compounding", holders: 918, volumeWeth: 44.1, blurb: "Grid telemetry rewards.", seed: 71 },
  { id: "sable", name: "Sable Archive", symbol: "SABLE", creator: "fern-collective", category: "RWA", stage: "curve", status: 1, priceWeth: 0.000121, change24h: -1.9, reserveWeth: 1.27, targetWeth: 6.5, trigger: "reserve", destination: "Concentrated", holders: 455, volumeWeth: 18.9, blurb: "Archival storage endowment.", seed: 83 },
  { id: "tide", name: "Tidepool", symbol: "TIDE", creator: "harbor-dao", category: "Gaming", stage: "ready", status: 2, priceWeth: 0.000777, change24h: 27.3, reserveWeth: 6.5, targetWeth: 6.5, trigger: "reserve", destination: "Compounding", holders: 2204, volumeWeth: 154.8, blurb: "ReadyToMigrate — awaiting separate migration transaction.", seed: 89 },
  { id: "ember", name: "Emberline", symbol: "EMBER", creator: "kiln-labs", category: "DeFi", stage: "curve", status: 1, priceWeth: 0.000455, change24h: 13.5, reserveWeth: 5.02, targetWeth: 6.5, trigger: "reserve", destination: "Concentrated", holders: 1730, volumeWeth: 88.4, blurb: "Fee-routing experiments.", seed: 97 },
  { id: "willow", name: "Willow Points", symbol: "WILLOW", creator: "fern-collective", category: "Social", stage: "curve", status: 1, priceWeth: 0.000039, change24h: 2.2, reserveWeth: 0.41, targetWeth: 6.5, trigger: "reserve", destination: "Compounding", holders: 266, volumeWeth: 6.7, blurb: "Points/rewards pilot.", seed: 103 },
];
export const creators = [
  { handle: "kiln-labs", name: "Kiln Labs", launches: 3, graduated: 0, followers: 4210 },
  { handle: "harbor-dao", name: "Harbor DAO", launches: 3, graduated: 1, followers: 6890 },
  { handle: "orbit-team", name: "Orbit Team", launches: 2, graduated: 1, followers: 3120 },
  { handle: "fern-collective", name: "Fern Collective", launches: 3, graduated: 0, followers: 1980 },
];
export function candles(seed: number, n = 90) {
  let s = seed * 7919; const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  let price = 100; const out = [];
  const start = Math.floor(Date.now() / 1000) - n * 3600;
  for (let i = 0; i < n; i++) {
    const open = price; const drift = (rnd() - 0.46) * 4; const close = Math.max(5, open + drift);
    out.push({ time: start + i * 3600, open, high: Math.max(open, close) + rnd() * 1.6, low: Math.min(open, close) - rnd() * 1.6, close, volume: 200 + rnd() * 1800 });
    price = close;
  }
  return out;
}
export const stageLabel: Record<Stage, string> = {
  curve: "On curve (status 1)", ready: "ReadyToMigrate (status 2)", migrated: "Migrated (status 3)", incident: "Incident — no pool",
};

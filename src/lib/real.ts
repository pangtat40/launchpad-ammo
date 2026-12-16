// Real GIWA Sepolia testnet reads for Launchpad Ammo's own Config 212 / LAMO.
// Read-only JSON-RPC from the browser; no wallet, no transactions.
import { createPublicClient, http, parseAbi, formatUnits } from "viem";

export const realDeployment = {
  chainId: 91342,
  chainName: "GIWA Sepolia",
  rpcUrl: "https://sepolia-rpc.giwa.io",
  registry: "0x6d043014972b87406C4757a5f2d655A24e0b0aF9",
  factory: "0x35353a2Dab7426EcCAe6f5FB267702a542ab68fA",
  configId: 212,
  configHash: "0x32d0003792fb5e0fe43b5219a9108e6f78e0e25492e0f81bdb9d7baa8e2f7848",
  token: "0xdc4b14695845a0Cc741276176d3a24Ed0AAed0e3",
  curve: "0xBE9432B6c1a2aFC9961870C0804B0923f94a6537",
  creator: "0x0ee4f619c0Dd2634b2A2A9c8Bd22e78024e94792",
  logo: "https://pangtat40.github.io/launchpad-ammo-sign/token-lamo/logo.png",
  metadata: "https://pangtat40.github.io/launchpad-ammo-sign/token-lamo/metadata.json",
  createTx: "0xb76d546c2cc760f8e0538a158ad08d5c5a672f746c3bb83030c120da771887ad",
  buyTx: "0xbab2fb3e3508f25e39216b3866d655bc52832f3e51e526908a064b361808d8ac",
  configTx: "0x135a1f4b71462bf6d81e83b42fbf546135d4d7e34e7dadb8e32ae53d41290fd1",
};

const curveAbi = parseAbi([
  "function status() view returns (uint8)",
  "function baseReserve() view returns (uint256)",
  "function quoteReserve() view returns (uint256)",
  "function configId() view returns (uint256)",
  "function migrationQuoteThreshold() view returns (uint256)",
  "function quoteExactInput(uint256 includedAmountIn, bool baseForQuote) view returns (uint256, uint256, uint256)",
]);
const erc20Abi = parseAbi([
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
]);

const client = createPublicClient({ transport: http(realDeployment.rpcUrl) });

export interface RealLamo {
  name: string; symbol: string; decimals: number; totalSupply: number;
  status: number; baseReserve: number; quoteReserveWeth: number;
  targetWeth: number; creatorBalance: number; priceWeth: number;
  blockNumber: string; fetchedAt: string;
}

export async function fetchRealLamo(): Promise<RealLamo> {
  const curve = realDeployment.curve as `0x${string}`;
  const token = realDeployment.token as `0x${string}`;
  const [status, baseReserve, quoteReserve, threshold, name, symbol, decimals, supply, creatorBal, quote, block] =
    await Promise.all([
      client.readContract({ address: curve, abi: curveAbi, functionName: "status" }),
      client.readContract({ address: curve, abi: curveAbi, functionName: "baseReserve" }),
      client.readContract({ address: curve, abi: curveAbi, functionName: "quoteReserve" }),
      client.readContract({ address: curve, abi: curveAbi, functionName: "migrationQuoteThreshold" }),
      client.readContract({ address: token, abi: erc20Abi, functionName: "name" }),
      client.readContract({ address: token, abi: erc20Abi, functionName: "symbol" }),
      client.readContract({ address: token, abi: erc20Abi, functionName: "decimals" }),
      client.readContract({ address: token, abi: erc20Abi, functionName: "totalSupply" }),
      client.readContract({ address: token, abi: erc20Abi, functionName: "balanceOf", args: [realDeployment.creator as `0x${string}`] }),
      client.readContract({ address: curve, abi: curveAbi, functionName: "quoteExactInput", args: [10n ** 15n, false] }),
      client.getBlockNumber(),
    ]);
  const outFor001 = Number(formatUnits(quote[1], decimals));
  return {
    name, symbol, decimals,
    totalSupply: Number(formatUnits(supply, decimals)),
    status: Number(status),
    baseReserve: Number(formatUnits(baseReserve, decimals)),
    quoteReserveWeth: Number(formatUnits(quoteReserve, 18)),
    targetWeth: Number(formatUnits(threshold, 18)),
    creatorBalance: Number(formatUnits(creatorBal, decimals)),
    priceWeth: outFor001 > 0 ? 0.001 / outFor001 : 0,
    blockNumber: block.toString(),
    fetchedAt: new Date().toISOString(),
  };
}

export async function quoteBuyLamo(wethAmount: number): Promise<number> {
  const raw = BigInt(Math.round(wethAmount * 1e18));
  const q = await client.readContract({
    address: realDeployment.curve as `0x${string}`, abi: curveAbi,
    functionName: "quoteExactInput", args: [raw, false],
  });
  return Number(formatUnits(q[1], 9));
}

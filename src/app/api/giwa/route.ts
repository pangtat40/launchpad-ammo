import { createPublicClient, http } from "viem";
import { chainProfile } from "@/lib/config";
export const dynamic = "force-dynamic";
// GIWA mode: real reads only, no signer, no mock fallback. Errors are reported honestly.
export async function GET() {
  try {
    const client = createPublicClient({ transport: http(chainProfile.rpcUrl, { retryCount: 0, timeout: 8000 }) });
    const [chainId, blockNumber] = await Promise.all([client.getChainId(), client.getBlockNumber()]);
    let sdk: string = "installed 0.4.3";
    try {
      const mod = await import("@ammora-protocol/sdk");
      sdk = `installed 0.4.3; exports sampled: ${Object.keys(mod).slice(0, 6).join(", ")}`;
    } catch (e) { sdk = `SDK import failed: ${e instanceof Error ? e.message : "unknown"}`; }
    return Response.json({ ok: true, chainId, expectedChainId: chainProfile.chainId, blockNumber: blockNumber.toString(), rpc: chainProfile.rpcUrl, sdk, note: "Read-only. No wallet connected; no transaction submitted." });
  } catch (e) {
    return Response.json({ ok: false, error: e instanceof Error ? e.message : "RPC read failed", note: "Live read failed; DEMO data is not substituted." }, { status: 502 });
  }
}

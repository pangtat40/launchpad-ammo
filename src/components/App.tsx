"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { tokens, creators, stageLabel, type Token } from "@/lib/data";
import { brand, chainProfile, graduationPolicy, blockedConfig } from "@/lib/config";
import { realDeployment, fetchRealLamo, quoteBuyLamo, type RealLamo } from "@/lib/real";
const Chart = dynamic(() => import("./Chart"), { ssr: false });

type View = "discover" | "detail" | "saved" | "creators" | "creator" | "create" | "portfolio" | "manage" | "revenue" | "releases" | "liquidity" | "earn" | "settings" | "start" | "help" | "policies" | "operator" | "terminal";
type Scenario = "visitor" | "holder" | "creator" | "recipient" | "operator";
const nav: [View, string][] = [["discover", "Discover"], ["terminal", "Terminal"], ["saved", "Saved"], ["creators", "Creators"], ["create", "Create"], ["portfolio", "Portfolio"], ["manage", "Creator desk"], ["revenue", "Revenue"], ["releases", "Releases"], ["liquidity", "Liquidity"], ["earn", "Earn"], ["operator", "Operator"], ["settings", "Settings"], ["start", "Getting started"], ["help", "Help"], ["policies", "Policies"]];

export default function App() {
  const [view, setView] = useState<View>("discover");
  const [scenario, setScenario] = useState<Scenario>("visitor");
  const [sel, setSel] = useState<Token>(tokens[0]);
  const [query, setQuery] = useState(""); const [stage, setStage] = useState("all");
  const [cat, setCat] = useState("all"); const [sort, setSort] = useState("volume");
  const [grid, setGrid] = useState(false);
  const [saved, setSaved] = useState<string[]>(["ammo"]);
  const [drafts, setDrafts] = useState<unknown[]>([]); const [receipts, setReceipts] = useState<unknown[]>([]);
  const [settings, setSettings] = useState<Record<string, unknown>>({ displayName: brand.name });
  const [notice, setNotice] = useState(""); const [giwa, setGiwa] = useState<string>("Not checked yet.");
  const [tab, setTab] = useState("Overview"); const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("0.10"); const [real, setReal] = useState<RealLamo | null>(null); const [realErr, setRealErr] = useState(""); const [quoteOut, setQuoteOut] = useState(""); const [creatorSel, setCreatorSel] = useState(creators[0]);

  // Local stack: /api/state file store. Public static DEMO (GitHub Pages):
  // honest browser-local fallback — same shapes, localStorage only.
  const applyState = (s: { saved?: string[]; drafts?: unknown[]; receipts?: unknown[]; settings?: Record<string, unknown> }) => {
    setSaved(s.saved ?? []); setDrafts(s.drafts ?? []); setReceipts(s.receipts ?? []); setSettings(s.settings ?? {});
  };
  const localState = () => {
    try { return JSON.parse(localStorage.getItem("launchpad-ammo-demo") ?? "{}"); } catch { return {}; }
  };
  useEffect(() => { fetchRealLamo().then(setReal).catch(() => setRealErr("Live GIWA Sepolia read failed; sample data below is not substituted for LAMO.")); }, []);
  useEffect(() => {
    fetch("/api/state").then(async (r) => { if (!r.ok) throw new Error("no api"); applyState(await r.json()); })
      .catch(() => applyState({ saved: ["ammo"], settings: { displayName: brand.name }, ...localState() }));
  }, []);
  const post = async (kind: string, value: unknown) => {
    try {
      const r = await fetch("/api/state", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, value }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Save failed.");
      applyState(j); return j;
    } catch (e) {
      if (e instanceof Error && /Blocked incident/.test(e.message)) { setNotice(e.message); return null; }
      const s = { saved, drafts, receipts, settings, ...localState() };
      if (kind === "draft") s.drafts = [value, ...(s.drafts ?? [])].slice(0, 50);
      else if (kind === "saved") s.saved = value as string[];
      else if (kind === "receipt") s.receipts = [value, ...(s.receipts ?? [])].slice(0, 100);
      else if (kind === "settings") s.settings = { ...s.settings, ...(value as object) };
      localStorage.setItem("launchpad-ammo-demo", JSON.stringify(s));
      applyState(s); return s;
    }
  };
  const filtered = useMemo(() => tokens
    .filter((t) => (stage === "all" || t.stage === stage) && (cat === "all" || t.category === cat))
    .filter((t) => `${t.name} ${t.symbol} ${t.creator}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === "change" ? b.change24h - a.change24h : sort === "reserve" ? b.reserveWeth - a.reserveWeth : b.volumeWeth - a.volumeWeth),
  [query, stage, cat, sort]);
  const counts = { graduated: tokens.filter((t) => t.status === 3).length, ready: tokens.filter((t) => t.status === 2 && t.stage === "ready").length, incident: tokens.filter((t) => t.stage === "incident").length };
  const open = (t: Token) => { setSel(t); setView("detail"); };
  const pct = Math.min(100, (sel.reserveWeth / sel.targetWeth) * 100);
  const displayName = String(settings.displayName ?? brand.name);

  return (
    <div className="shell">
      <header>
        <button className="brand" onClick={() => setView("discover")}><span className="mark">{brand.logoMark}</span> {displayName}</button>
        <span className="demo">GIWA Sepolia testnet · LAMO live on-chain · other launches are sample data</span>
        <div className="row gap">
          <label className="small muted">Preview scenario
            <select value={scenario} onChange={(e) => setScenario(e.target.value as Scenario)}>
              {["visitor", "holder", "creator", "recipient", "operator"].map((s) => <option key={s}>{s}</option>)}
            </select></label>
          <button className="btn ghost" onClick={() => setNotice("Real wallet connection is separate and unavailable in DEMO. Preview scenarios never grant live authority.")}>Connect wallet</button>
        </div>
      </header>
      <nav>{nav.map(([v, label]) => <button key={v} className={view === v ? "nav on" : "nav"} onClick={() => setView(v)}>{label}</button>)}</nav>
      {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice("")}>×</button></div>}

      {view === "discover" && (<main>
        <section className="hero"><h1>{brand.tagline}</h1>
          <p className="muted">LAMO below is live on GIWA Sepolia testnet under our registered Config #212; the other launches are fictional samples for review. Graduation target: <b>{graduationPolicy.targetWeth} WETH</b> net quote reserve (owner review required; real creation disabled until a matching Config is confirmed on {chainProfile.chainName}).</p>
          <div className="stats">
            <div><b>{tokens.length}</b><span>sample launches</span></div>
            <div><b>{counts.graduated}</b><span>Migrated (status 3)</span></div>
            <div><b>{counts.ready}</b><span>ReadyToMigrate (status 2)</span></div>
            <div><b>{counts.incident}</b><span>incident, no pool</span></div>
            <div><b>{tokens.reduce((a, t) => a + t.volumeWeth, 0).toFixed(1)} WETH</b><span>sample volume</span></div>
          </div></section>
        <h2>Live on GIWA Sepolia</h2>
        {real ? <section className="panel"><div className="row wrap gap"><img src={realDeployment.logo} alt="LAMO logo" className="thumb" />
          <div><h3>{real.name} ({real.symbol}) — real testnet token</h3>
          <p className="small">Status {real.status} (on curve) · Config #{realDeployment.configId} · price ≈ {real.priceWeth.toExponential(3)} WETH · quote reserve {real.quoteReserveWeth.toFixed(5)} / {real.targetWeth} WETH ({(real.quoteReserveWeth / real.targetWeth * 100).toFixed(3)}% to graduation) · base reserve {Math.round(real.baseReserve).toLocaleString()} LAMO · supply {real.totalSupply.toLocaleString()} · creator holds {real.creatorBalance.toLocaleString(undefined,{maximumFractionDigits:2})} LAMO</p>
          <div className="bar"><i style={{ width: `${Math.max(0.5, real.quoteReserveWeth / real.targetWeth * 100)}%` }} /></div>
          <p className="small muted">Token {realDeployment.token} · Curve {realDeployment.curve} · read at block {real.blockNumber}. Testnet only — no real funds.</p></div></div></section>
        : <p className="muted">{realErr || "Reading LAMO from GIWA Sepolia…"}</p>}
        <h2>Featured (sample)</h2>
        <div className="cards">{tokens.slice(0, 3).map((t) => <TokenCard key={t.id} t={t} open={open} saved={saved} toggle={async () => post("saved", saved.includes(t.id) ? saved.filter((x) => x !== t.id) : [...saved, t.id])} />)}</div>
        <div className="row wrap gap controls">
          <input aria-label="Search tokens" placeholder="Search name, symbol, creator…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select aria-label="Stage filter" value={stage} onChange={(e) => setStage(e.target.value)}>
            <option value="all">All stages</option><option value="curve">On curve (1)</option><option value="ready">ReadyToMigrate (2)</option><option value="migrated">Migrated (3)</option><option value="incident">Incident</option>
          </select>
          <select aria-label="Category filter" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="all">All categories</option>{[...new Set(tokens.map((t) => t.category))].map((c) => <option key={c}>{c}</option>)}
          </select>
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}><option value="volume">Volume</option><option value="change">24h change</option><option value="reserve">Reserve</option></select>
          <button className="chip" onClick={() => setGrid(!grid)}>{grid ? "Table view" : "Grid view"}</button>
          <span className="muted small">{filtered.length} of {tokens.length}</span>
        </div>
        {grid ? <div className="cards">{filtered.map((t) => <TokenCard key={t.id} t={t} open={open} saved={saved} toggle={async () => post("saved", saved.includes(t.id) ? saved.filter((x) => x !== t.id) : [...saved, t.id])} />)}</div>
        : <div className="tablewrap"><table><thead><tr><th>Token</th><th>Stage</th><th>Price (WETH)</th><th>24h</th><th>Reserve / target</th><th>Destination</th><th>Holders</th><th></th></tr></thead>
          <tbody>{filtered.map((t) => <tr key={t.id} onClick={() => open(t)}><td><b>{t.symbol}</b> {t.name}<br /><span className="muted small">@{t.creator} · {t.category}</span></td>
            <td><span className={`badge ${t.stage}`}>{stageLabel[t.stage]}</span></td><td>{t.priceWeth || "—"}</td>
            <td className={t.change24h >= 0 ? "up" : "down"}>{t.change24h}%</td>
            <td>{t.reserveWeth} / {t.targetWeth} WETH ({t.trigger})<div className="bar"><i style={{ width: `${Math.min(100, t.reserveWeth / t.targetWeth * 100)}%` }} /></div></td>
            <td>{t.destination}</td><td>{t.holders}</td><td>{saved.includes(t.id) ? "★" : "☆"}</td></tr>)}</tbody></table></div>}
      </main>)}

      {(view === "detail" || view === "terminal") && (<main>
        <button className="chip" onClick={() => setView("discover")}>← Discover</button>
        <h1>{sel.name} <span className="muted">{sel.symbol}</span> <span className={`badge ${sel.stage}`}>{stageLabel[sel.stage]}</span></h1>
        <p className="muted">{sel.blurb} Creator @{sel.creator} · destination {sel.destination} · trigger {sel.trigger === "reserve" ? "quote-reserve threshold" : "price (migrationSqrtPrice)"}</p>
        {sel.stage === "incident" && <div className="alert">Incident record: Config #{blockedConfig.configId} on registry {blockedConfig.registry}, hash {blockedConfig.configHash}. {blockedConfig.reason} Curve trading and pool migration are unavailable; do not send tokens/ETH to repair it. Identity above is for operator support.</div>}
        <div className="grid2"><section className="panel"><Chart seed={sel.seed} />
          <div className="row wrap gap">{["Overview", "Research", "Holders", "Lifecycle"].map((t) => <button key={t} className={tab === t ? "chip on" : "chip"} onClick={() => setTab(t)}>{t}</button>)}</div>
          {tab === "Overview" && <p>Reserve {sel.reserveWeth} / {sel.targetWeth} WETH ({pct.toFixed(1)}%). {sel.status === 2 && sel.stage === "ready" ? "Target reached; a separate migration transaction must create the pool — not graduated yet." : sel.status === 3 ? "Migrated; canonical pool reconciled (demo)." : "Trading on the bonding curve (demo)."}</p>}
          {tab === "Research" && <p className="muted">Sample research notes, tokenomics and risk flags would appear here. No community/comments/chat by design.</p>}
          {tab === "Holders" && <p>{sel.holders} sample holders. Distribution chart is sample data.</p>}
          {tab === "Lifecycle" && <ol className="life"><li className="done">Config registered</li><li className="done">Curve active (status 1)</li>
            <li className={sel.status >= 2 ? "done" : ""}>Target reached → ReadyToMigrate (status 2)</li>
            <li className={sel.status === 3 ? "done" : ""}>Migration receipt + canonical pool → Migrated (status 3)</li></ol>}
        </section>
        <aside className="panel"><h3>Trade (demo)</h3>
          <div className="row gap"><button className={side === "buy" ? "chip on" : "chip"} onClick={() => setSide("buy")}>Buy</button>
          <button className={side === "sell" ? "chip on" : "chip"} onClick={() => setSide("sell")}>Sell</button></div>
          <label>Amount (WETH)<input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" /></label>
          {real && <><button className="chip" onClick={async () => { try { const out = await quoteBuyLamo(parseFloat(amount) || 0); setQuoteOut(`Live curve quote: ${amount} WETH ≈ ${out.toLocaleString(undefined,{maximumFractionDigits:2})} LAMO (1% fee included).`); } catch { setQuoteOut("Quote read failed."); } }}>Live LAMO quote</button>{quoteOut && <p className="small">{quoteOut}</p>}</>}
          <p className="small muted">Preview only. Final-buy checks (terminal-dust / wouldLeaveTerminalDust / graduation-boundary) run against the real curve in GIWA mode before any approval.</p>
          <button className="btn" disabled={sel.stage === "incident"} onClick={async () => { await post("receipt", { kind: side, symbol: sel.symbol, amount, status: "preview — not submitted (demo)", at: new Date().toISOString() }); setNotice("Preview receipt recorded. Nothing was submitted."); }}>Review {side} preview</button>
          <button className="btn ghost" disabled title="Real creation/migration requires confirmed Config and wallet signature">Graduate (disabled in demo)</button>
        </aside></div>
      </main>)}

      {view === "saved" && <main><h1>Saved tokens</h1><div className="cards">{tokens.filter((t) => saved.includes(t.id)).map((t) => <TokenCard key={t.id} t={t} open={open} saved={saved} toggle={async () => post("saved", saved.filter((x) => x !== t.id))} />)}</div>{!saved.length && <p className="muted">Nothing saved yet.</p>}</main>}
      {view === "creators" && <main><h1>Creators</h1><div className="cards">{creators.map((c) => <button key={c.handle} className="card" onClick={() => { setCreatorSel(c); setView("creator"); }}><b>{c.name}</b><span>@{c.handle}</span><span className="muted">{c.launches} launches · {c.graduated} migrated · {c.followers} followers (sample)</span></button>)}</div></main>}
      {view === "creator" && <main><h1>{creatorSel.name}</h1><p className="muted">@{creatorSel.handle} · public creator profile (sample)</p><div className="cards">{tokens.filter((t) => t.creator === creatorSel.handle).map((t) => <TokenCard key={t.id} t={t} open={open} saved={saved} toggle={async () => {}} />)}</div></main>}
      {view === "create" && <Create post={post} drafts={drafts} setNotice={setNotice} />}
      {view === "portfolio" && <main><h1>Portfolio & activity</h1><p className="muted">Scenario: {scenario}. {scenario === "visitor" ? "Connect a wallet in GIWA mode or pick the holder scenario to preview holdings." : "Fictional holdings below."}</p>
        {scenario !== "visitor" && <div className="tablewrap"><table><thead><tr><th>Token</th><th>Balance</th><th>Value</th></tr></thead><tbody>
          <tr><td>AMMO</td><td>1,250,000</td><td>0.515 WETH</td></tr><tr><td>ORBIT</td><td>84,000</td><td>0.101 WETH</td></tr></tbody></table></div>}
        <h2>Activity / receipts</h2>{receipts.length ? <ul>{(receipts as { kind: string; symbol: string; amount: string; status: string; at: string }[]).map((r, i) => <li key={i}>{r.at} — {r.kind} {r.amount} WETH {r.symbol}: {r.status}</li>)}</ul> : <p className="muted">No preview receipts yet. Try a trade preview on a token page.</p>}</main>}
      {view === "manage" && <main><h1>Creator desk</h1><p className="muted">Manage launches, metadata and creator role. Real actions require the Creator wallet; demo shows state only.</p>
        <div className="cards">{tokens.filter((t) => t.creator === "kiln-labs").map((t) => <TokenCard key={t.id} t={t} open={open} saved={saved} toggle={async () => {}} />)}</div></main>}
      {view === "revenue" && <main><h1>Revenue</h1><p>Sample claimable fees: <b>0.184 WETH</b> (fictional). Real claims verify FeeVault, beneficiary and delegate grant (SELF/DELEGATE/NO_GRANT) before signing; NO_GRANT disables submission.</p>
        <button className="btn" disabled>Claim fees (disabled in demo)</button></main>}
      {view === "releases" && <main><h1>Releases</h1><div className="tablewrap"><table><thead><tr><th>Schedule</th><th>Recipient</th><th>Next unlock</th><th>Amount</th></tr></thead><tbody>
        <tr><td>Team vesting (sample)</td><td>recipient scenario</td><td>2027-01-15</td><td>2.5% supply</td></tr>
        <tr><td>LP lock (sample)</td><td>partner LP wallet — owner to set</td><td>2027-06-01</td><td>locked principal</td></tr></tbody></table></div></main>}
      {view === "liquidity" && <main><h1>Liquidity</h1><p className="muted">Post-graduation pools route by actual destination: Concentrated positions vs Compounding pool/LP flow are discovered separately — never assumed identical.</p>
        <div className="cards">{tokens.filter((t) => t.status === 3).map((t) => <TokenCard key={t.id} t={t} open={open} saved={saved} toggle={async () => {}} />)}</div></main>}
      {view === "earn" && <main><h1>Earn & Points</h1><p className="muted">Supported earn programs and Points appear only when their deployment/asset/account requirements are met. None are enabled in DEMO; nothing here promises yield.</p></main>}
      {view === "settings" && <main><h1>Settings</h1><label>Display name<input value={displayName} onChange={(e) => setSettings({ ...settings, displayName: e.target.value })} /></label>
        <button className="btn" onClick={async () => { await post("settings", settings); setNotice("Settings saved locally; they survive reload/restart."); }}>Save settings</button>
        <p className="muted small">Presentation only — never rewrites on-chain economics. Fee/allocation changes need a newly reviewed Config.</p></main>}
      {view === "start" && <main><h1>Getting started</h1><ol><li>Browse Discover and open a token.</li><li>Use the Preview scenario selector to inspect holder/creator/recipient views.</li><li>Create a draft with image upload (demo storage).</li><li>Operator reviews economics, connects storage, registers a Config on GIWA Sepolia with their wallet.</li><li>Deploy only after explicit owner choice.</li></ol></main>}
      {view === "help" && <main><h1>Help</h1><p>Pages: {nav.map(([, l]) => l).join(", ")}, plus token detail and creator profiles. Funding help: native ETH pays gas; WETH is a separate ERC-20 balance — wrap only when the quote token is the deployment wrapped-native asset. Pending receipts are reconciled before any resend; never repeat a successful buy.</p></main>}
      {view === "policies" && <main><h1>Policies</h1><p>Valid Config creation and supported/enabled paths need no per-team Ammora approval. Wallet signatures, allowances, reviewHash/session limits and holder consent remain required. New implementations, restricted asset/aggregation policies, privileged settings, existing external-module rights changes and recovery keep their review gates. GIWA testnet does not certify mainnet or arbitrary issuer assets.</p></main>}
      {view === "operator" && <Operator giwa={giwa} setGiwa={setGiwa} settings={settings} setSettings={setSettings} post={post} setNotice={setNotice} />}
      <footer className="muted small">{displayName} · DEMO sample data · {chainProfile.chainName} ({chainProfile.chainId}) testnet profile · {chainProfile.sdk} · Deploy locked until owner chooses it.</footer>
    </div>
  );
}

function TokenCard({ t, open, saved, toggle }: { t: Token; open: (t: Token) => void; saved: string[]; toggle: () => void }) {
  return <div className="card"><button className="cardmain" onClick={() => open(t)}><b>{t.symbol}</b><span>{t.name}</span>
    <span className={`badge ${t.stage}`}>{stageLabel[t.stage]}</span>
    <span className="muted small">{t.reserveWeth}/{t.targetWeth} WETH · {t.destination}</span></button>
    <button className="chip" onClick={toggle}>{saved.includes(t.id) ? "★ Saved" : "☆ Save"}</button></div>;
}

function Create({ post, drafts, setNotice }: { post: (k: string, v: unknown) => Promise<unknown>; drafts: unknown[]; setNotice: (s: string) => void }) {
  const [name, setName] = useState(""); const [symbol, setSymbol] = useState(""); const [desc, setDesc] = useState("");
  const [dest, setDest] = useState("Concentrated"); const [img, setImg] = useState<string>("");
  const [progress, setProgress] = useState(""); const fileRef = useRef<HTMLInputElement>(null);
  const upload = async (f: File) => {
    setProgress(`Uploading ${f.name}…`);
    if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(f.type)) { setProgress(""); setNotice("Unsupported type. Use PNG, JPEG, WebP or GIF (SVG/HTML rejected)."); return; }
    if (f.size > 2 * 1024 * 1024) { setProgress(""); setNotice("File too large. Limit is 2 MB."); return; }
    try {
      const form = new FormData(); form.append("file", f);
      const r = await fetch("/api/upload", { method: "POST", body: form });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Upload failed — retry keeps your text.");
      setImg(j.url); setProgress(`Stored in local DEMO storage (${j.id}). Not live storage.`);
    } catch {
      // Static public DEMO: keep the image in this browser only.
      const url = await new Promise<string>((res, rej) => { const rd = new FileReader(); rd.onload = () => res(String(rd.result)); rd.onerror = rej; rd.readAsDataURL(f); });
      setImg(url); setProgress("Stored in this browser (static DEMO). Not live storage.");
    }
  };
  return <main><h1>Create a token (guided draft)</h1>
    <div className="grid2"><section className="panel">
      <label>Token name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Harborlight" /></label>
      <label>Symbol<input value={symbol} onChange={(e) => setSymbol(e.target.value.toUpperCase())} placeholder="HARBOR" /></label>
      <label>Description<textarea value={desc} onChange={(e) => setDesc(e.target.value)} /></label>
      <label>Graduation destination<select value={dest} onChange={(e) => setDest(e.target.value)}><option>Concentrated</option><option>Compounding</option></select></label>
      <div className="drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) upload(f); }}>
        {img ? <img src={img} alt="Token preview" className="thumb" /> : <span>Drop image here (PNG/JPEG/WebP/GIF, max 2 MB)</span>}
        <div className="row gap"><button className="chip" onClick={() => fileRef.current?.click()}>Choose image</button>
        {img && <button className="chip" onClick={() => setImg("")}>Remove</button>}</div>
        <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
        {progress && <p className="small muted">{progress}</p>}
      </div>
      <p className="small">Launch summary: new launches use the recommended <b>6.5 WETH</b> net-quote-reserve target ({graduationPolicy.migrationQuoteThresholdRaw} raw, 18 decimals), destination <b>{dest}</b>. Supply, fees, recipients and locks are owner decisions — see SETUP_REQUIRED.md. Real creation is disabled until a reviewed matching Config is confirmed; incident Config #{blockedConfig.configId} is blocked.</p>
      <div className="row gap"><button className="btn" onClick={async () => { const r = await post("draft", { name, symbol, desc, destination: dest, image: img, targetWeth: "6.5", chainId: 91342, at: new Date().toISOString() }); if (r) setNotice("Draft saved locally; it survives reload/restart."); }}>Save draft</button>
      <button className="btn" disabled title="Requires confirmed Config + wallet signature">Create on GIWA Sepolia (disabled)</button></div>
    </section>
    <aside className="panel"><h3>Live preview</h3>{img && <img src={img} alt="" className="thumb" />}<b>{symbol || "SYMBOL"}</b><p>{name || "Token name"}</p><p className="muted">{desc || "Description…"}</p>
      <h3>Saved drafts ({drafts.length})</h3><ul>{(drafts as { name?: string; symbol?: string }[]).map((d, i) => <li key={i}>{d.symbol || "?"} — {d.name || "untitled"}</li>)}</ul></aside></div></main>;
}

function Operator({ giwa, setGiwa, settings, setSettings, post, setNotice }: { giwa: string; setGiwa: (s: string) => void; settings: Record<string, unknown>; setSettings: (s: Record<string, unknown>) => void; post: (k: string, v: unknown) => Promise<unknown>; setNotice: (s: string) => void }) {
  const [storage, setStorage] = useState("Local demo: ready. Cloudinary: not connected.");
  return <main><h1>Operator</h1>
    <section className="panel"><h2>Branding</h2><label>Display name<input value={String(settings.displayName ?? "")} onChange={(e) => setSettings({ ...settings, displayName: e.target.value })} /></label>
      <button className="btn" onClick={async () => { await post("settings", settings); setNotice("Branding saved."); }}>Save branding</button></section>
    <section className="panel"><h2>Media and storage</h2><p>{storage}</p>
      <p className="muted small">Operator connects one service once (Cloudinary recommended; Supabase/Pinata adapters not implemented, shown unavailable). Secrets stay server-side; never paste keys in chat. Creators only see the uploader.</p>
      <button className="btn" onClick={() => setStorage("Test connection: local DEMO storage ready; Cloudinary missing — connect the operator account to enable live uploads. No upload was faked.")}>Test connection</button></section>
    <section className="panel"><h2>GIWA Sepolia read check</h2><p className="small">{giwa}</p>
      <button className="btn" onClick={async () => {
        setGiwa("Reading public RPC…");
        try {
          const r = await fetch("/api/giwa"); if (!r.ok) throw new Error("no api");
          setGiwa(JSON.stringify(await r.json()));
        } catch {
          // Static public DEMO: direct read-only JSON-RPC from the browser.
          try {
            const rpc = async (method: string) => {
              const r = await fetch(chainProfile.rpcUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params: [] }) });
              const j = await r.json(); if (j.error) throw new Error(j.error.message ?? method); return j.result as string;
            };
            const [chainId, block] = await Promise.all([rpc("eth_chainId"), rpc("eth_blockNumber")]);
            setGiwa(JSON.stringify({ ok: true, chainId: parseInt(chainId, 16), expectedChainId: chainProfile.chainId, blockNumber: parseInt(block, 16).toString(), rpc: chainProfile.rpcUrl, sdk: "@ammora-protocol/sdk 0.4.3 (build-time dependency)", note: "Read-only direct RPC. No wallet connected; no transaction submitted." }));
          } catch (e) { setGiwa(JSON.stringify({ ok: false, error: e instanceof Error ? e.message : "RPC read failed", note: "Live read failed; DEMO data is not substituted." })); }
        }
      }}>Run read-only check</button></section>
    <section className="panel"><h2>Registered Config #212 (real, GIWA Sepolia)</h2>
      <ul className="small"><li>Registry {realDeployment.registry}</li><li>Config hash {realDeployment.configHash}</li>
      <li>Factory {realDeployment.factory}</li><li>Economics: supply 1,000,000,000 · decimals 9 · 6.5 WETH net-quote-reserve target · Concentrated · 1% fee, 50/50 Creator/Partner · creation fee 0</li>
      <li>First token LAMO {realDeployment.token} on curve {realDeployment.curve}</li></ul></section>
    <section className="panel"><h2>Policy qualification</h2>
      <ul className="small"><li>totalSupply ≥ worstCaseCurveBaseSold + grossMigrationBaseRequired + lockedBaseTotal</li>
      <li>quote reserve after surplus/fees ≥ grossMigrationQuoteRequired</li>
      <li>at migration: baseReserve ≥ grossMigrationBaseRequired + lockedBaseTotal</li>
      <li>Zero base threshold still derives a positive required base amount.</li>
      <li>Last-buy terminal-dust checks run before approval in GIWA mode.</li></ul></section>
    <section className="panel"><h2>Deployment</h2><p>State: <b>LOCAL_REVIEW_READY + AWAITING_OWNER</b>. Deploy is locked until the owner explicitly chooses it after economics review, Config confirmation and storage connection. DEMO operator cannot deploy.</p>
      <button className="btn" disabled>Deploy (locked)</button></section></main>;
}

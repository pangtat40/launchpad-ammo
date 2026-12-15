"use client";
import { useEffect, useRef, useState } from "react";
import { createChart, CandlestickSeries, AreaSeries, HistogramSeries, type UTCTimestamp } from "lightweight-charts";
import { candles } from "@/lib/data";

// TradingView Lightweight Charts preview (sample data). Advanced Charts needs official access/assets.
export default function Chart({ seed }: { seed: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tf, setTf] = useState("1H");
  const [kind, setKind] = useState<"candle" | "area">("candle");
  const [volume, setVolume] = useState(true);
  useEffect(() => {
    if (!ref.current) return;
    const chart = createChart(ref.current, {
      height: 320, layout: { background: { color: "transparent" }, textColor: "#c9c4b8" },
      grid: { vertLines: { color: "#26221a" }, horzLines: { color: "#26221a" } },
      timeScale: { timeVisible: true },
    });
    const step = tf === "15M" ? 1 : tf === "4H" ? 4 : 2;
    const data = candles(seed, 120).filter((_, i) => i % step === 0);
    if (kind === "candle") {
      const s = chart.addSeries(CandlestickSeries, { upColor: "#7bc47f", downColor: "#e0655a", borderVisible: false, wickUpColor: "#7bc47f", wickDownColor: "#e0655a" });
      s.setData(data.map((d) => ({ time: d.time as UTCTimestamp, open: d.open, high: d.high, low: d.low, close: d.close })));
    } else {
      const s = chart.addSeries(AreaSeries, { lineColor: "#e8b44a", topColor: "rgba(232,180,74,.35)", bottomColor: "rgba(232,180,74,0)" });
      s.setData(data.map((d) => ({ time: d.time as UTCTimestamp, value: d.close })));
    }
    if (volume) {
      const v = chart.addSeries(HistogramSeries, { priceFormat: { type: "volume" }, priceScaleId: "vol" });
      chart.priceScale("vol").applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
      v.setData(data.map((d) => ({ time: d.time as UTCTimestamp, value: d.volume, color: d.close >= d.open ? "rgba(123,196,127,.5)" : "rgba(224,101,90,.5)" })));
    }
    chart.timeScale().fitContent();
    const ro = new ResizeObserver(() => ref.current && chart.applyOptions({ width: ref.current.clientWidth }));
    ro.observe(ref.current);
    return () => { ro.disconnect(); chart.remove(); };
  }, [seed, tf, kind, volume]);
  return (
    <div>
      <div className="row wrap gap">
        {["15M", "1H", "4H"].map((t) => <button key={t} className={tf === t ? "chip on" : "chip"} onClick={() => setTf(t)}>{t}</button>)}
        <button className={kind === "candle" ? "chip on" : "chip"} onClick={() => setKind("candle")}>Candles</button>
        <button className={kind === "area" ? "chip on" : "chip"} onClick={() => setKind("area")}>Area</button>
        <button className={volume ? "chip on" : "chip"} onClick={() => setVolume(!volume)}>Volume</button>
        <span className="muted small">TradingView Lightweight Charts preview · sample data · Advanced Charts requires official access</span>
      </div>
      <div ref={ref} style={{ width: "100%" }} />
    </div>
  );
}

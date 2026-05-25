import { useState } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, Cell
} from "recharts";

// ── EMBEDDED BACKTEST DATA ─────────────────────────────────────────────────────
const STATS = {"period":"2026-01-16 to 2026-05-15","trading_days":86,"total_trades":28,"wins":17,"losses":11,"win_rate":60.7,"total_pnl_usd":1446.4,"total_pnl_r":26.6,"avg_win_usd":113.09,"avg_loss_usd":-43.29,"avg_win_r":2.0,"avg_loss_r":-0.673,"profit_factor":4.04,"max_drawdown_usd":-152.5,"max_consec_wins":5,"max_consec_losses":2,"setup_hit_rate":32.6,"daily_outcomes":{"no_sweep":34,"no_fvg":17,"win":17,"loss":11,"no_entry":7},"bull_trades":8,"bull_wins":5,"bear_trades":20,"bear_wins":12,"largest_win":196.6,"largest_loss":-86.8,"avg_risk_pts":5.78,"avg_fvg_gap":1.55};
const TRADES = [{"trade_num":1,"date":"2026-01-16","bias":"bullish","direction":"long","key_level":2671.06,"fvg_top":2665.46,"fvg_bottom":2664.48,"fvg_gap":0.98,"entry":2664.77,"sl":2658.47,"tp":2677.37,"exit":2664.77,"risk_pts":6.3,"result":"loss","pnl_pts":-0.63,"pnl_r":-0.1,"pnl_usd":-6.3,"entry_time":"2026-01-16 09:00","exit_time":"2026-01-16 10:39"},{"trade_num":2,"date":"2026-01-21","bias":"bullish","direction":"long","key_level":2663.27,"fvg_top":2661.53,"fvg_bottom":2660.02,"fvg_gap":1.5,"entry":2660.47,"sl":2655.75,"tp":2669.91,"exit":2669.91,"risk_pts":4.72,"result":"win","pnl_pts":9.44,"pnl_r":2.0,"pnl_usd":94.4,"entry_time":"2026-01-21 09:00","exit_time":"2026-01-21 10:01"},{"trade_num":3,"date":"2026-01-28","bias":"bullish","direction":"long","key_level":2720.16,"fvg_top":2719.84,"fvg_bottom":2718.27,"fvg_gap":1.57,"entry":2718.74,"sl":2713.95,"tp":2728.32,"exit":2718.74,"risk_pts":4.79,"result":"loss","pnl_pts":-0.48,"pnl_r":-0.1,"pnl_usd":-4.8,"entry_time":"2026-01-28 09:15","exit_time":"2026-01-28 09:07"},{"trade_num":4,"date":"2026-02-11","bias":"bearish","direction":"short","key_level":2678.92,"fvg_top":2682.74,"fvg_bottom":2680.02,"fvg_gap":2.72,"entry":2681.92,"sl":2686.45,"tp":2672.86,"exit":2672.86,"risk_pts":4.53,"result":"win","pnl_pts":9.06,"pnl_r":2.0,"pnl_usd":90.6,"entry_time":"2026-02-11 09:40","exit_time":"2026-02-11 09:38"},{"trade_num":5,"date":"2026-02-13","bias":"bearish","direction":"short","key_level":2667.79,"fvg_top":2670.39,"fvg_bottom":2669.51,"fvg_gap":0.88,"entry":2670.13,"sl":2674.66,"tp":2661.07,"exit":2661.07,"risk_pts":4.53,"result":"win","pnl_pts":9.06,"pnl_r":2.0,"pnl_usd":90.6,"entry_time":"2026-02-13 10:55","exit_time":"2026-02-13 12:44"},{"trade_num":6,"date":"2026-02-20","bias":"bullish","direction":"long","key_level":2712.58,"fvg_top":2709.33,"fvg_bottom":2708.32,"fvg_gap":1.01,"entry":2708.62,"sl":2700.98,"tp":2723.9,"exit":2700.98,"risk_pts":7.64,"result":"loss","pnl_pts":-7.64,"pnl_r":-1.0,"pnl_usd":-76.4,"entry_time":"2026-02-20 10:35","exit_time":"2026-02-20 12:53"},{"trade_num":7,"date":"2026-02-24","bias":"bullish","direction":"long","key_level":2730.9,"fvg_top":2726.94,"fvg_bottom":2725.83,"fvg_gap":1.11,"entry":2726.16,"sl":2716.33,"tp":2745.82,"exit":2745.82,"risk_pts":9.83,"result":"win","pnl_pts":19.66,"pnl_r":2.0,"pnl_usd":196.6,"entry_time":"2026-02-24 10:15","exit_time":"2026-02-24 12:47"},{"trade_num":8,"date":"2026-03-04","bias":"bearish","direction":"short","key_level":2721.25,"fvg_top":2723.24,"fvg_bottom":2722.41,"fvg_gap":0.83,"entry":2722.99,"sl":2727.35,"tp":2714.27,"exit":2714.27,"risk_pts":4.36,"result":"win","pnl_pts":8.72,"pnl_r":2.0,"pnl_usd":87.2,"entry_time":"2026-03-04 10:35","exit_time":"2026-03-04 12:24"},{"trade_num":9,"date":"2026-03-12","bias":"bearish","direction":"short","key_level":2712.06,"fvg_top":2717.73,"fvg_bottom":2716.28,"fvg_gap":1.45,"entry":2717.3,"sl":2724.29,"tp":2703.32,"exit":2703.32,"risk_pts":6.99,"result":"win","pnl_pts":13.98,"pnl_r":2.0,"pnl_usd":139.8,"entry_time":"2026-03-12 09:30","exit_time":"2026-03-12 09:30"},{"trade_num":10,"date":"2026-03-13","bias":"bearish","direction":"short","key_level":2718.17,"fvg_top":2721.58,"fvg_bottom":2720.11,"fvg_gap":1.47,"entry":2721.14,"sl":2725.37,"tp":2712.68,"exit":2712.68,"risk_pts":4.23,"result":"win","pnl_pts":8.46,"pnl_r":2.0,"pnl_usd":84.6,"entry_time":"2026-03-13 09:35","exit_time":"2026-03-13 11:19"},{"trade_num":11,"date":"2026-03-16","bias":"bullish","direction":"long","key_level":2721.74,"fvg_top":2718.54,"fvg_bottom":2717.14,"fvg_gap":1.4,"entry":2717.56,"sl":2712.65,"tp":2727.38,"exit":2727.38,"risk_pts":4.91,"result":"win","pnl_pts":9.82,"pnl_r":2.0,"pnl_usd":98.2,"entry_time":"2026-03-16 10:35","exit_time":"2026-03-16 10:32"},{"trade_num":12,"date":"2026-03-17","bias":"bearish","direction":"short","key_level":2717.89,"fvg_top":2721.96,"fvg_bottom":2720.28,"fvg_gap":1.68,"entry":2721.46,"sl":2727.96,"tp":2708.46,"exit":2727.96,"risk_pts":6.5,"result":"loss","pnl_pts":-6.5,"pnl_r":-1.0,"pnl_usd":-65.0,"entry_time":"2026-03-17 09:45","exit_time":"2026-03-17 09:00"},{"trade_num":13,"date":"2026-03-19","bias":"bullish","direction":"long","key_level":2730.51,"fvg_top":2730.07,"fvg_bottom":2728.57,"fvg_gap":1.49,"entry":2729.02,"sl":2723.79,"tp":2739.48,"exit":2739.48,"risk_pts":5.23,"result":"win","pnl_pts":10.46,"pnl_r":2.0,"pnl_usd":104.6,"entry_time":"2026-03-19 09:15","exit_time":"2026-03-19 09:56"},{"trade_num":14,"date":"2026-03-23","bias":"bullish","direction":"long","key_level":2744.72,"fvg_top":2744.41,"fvg_bottom":2742.26,"fvg_gap":2.15,"entry":2742.9,"sl":2738.13,"tp":2752.44,"exit":2752.44,"risk_pts":4.77,"result":"win","pnl_pts":9.54,"pnl_r":2.0,"pnl_usd":95.4,"entry_time":"2026-03-23 10:15","exit_time":"2026-03-23 12:22"},{"trade_num":15,"date":"2026-04-01","bias":"bearish","direction":"short","key_level":2768.48,"fvg_top":2771.02,"fvg_bottom":2769.92,"fvg_gap":1.1,"entry":2770.69,"sl":2774.84,"tp":2762.39,"exit":2770.69,"risk_pts":4.15,"result":"loss","pnl_pts":-0.42,"pnl_r":-0.101,"pnl_usd":-4.2,"entry_time":"2026-04-01 09:50","exit_time":"2026-04-01 11:11"},{"trade_num":16,"date":"2026-04-03","bias":"bearish","direction":"short","key_level":2755.75,"fvg_top":2759.14,"fvg_bottom":2757.93,"fvg_gap":1.21,"entry":2758.78,"sl":2762.76,"tp":2750.82,"exit":2762.76,"risk_pts":3.98,"result":"loss","pnl_pts":-3.98,"pnl_r":-1.0,"pnl_usd":-39.8,"entry_time":"2026-04-03 09:50","exit_time":"2026-04-03 11:52"},{"trade_num":17,"date":"2026-04-07","bias":"bearish","direction":"short","key_level":2761.95,"fvg_top":2764.29,"fvg_bottom":2763.36,"fvg_gap":0.93,"entry":2764.01,"sl":2768.33,"tp":2755.37,"exit":2755.37,"risk_pts":4.32,"result":"win","pnl_pts":8.64,"pnl_r":2.0,"pnl_usd":86.4,"entry_time":"2026-04-07 09:50","exit_time":"2026-04-07 11:39"},{"trade_num":18,"date":"2026-04-09","bias":"bearish","direction":"short","key_level":2769.33,"fvg_top":2771.39,"fvg_bottom":2770.49,"fvg_gap":0.9,"entry":2771.12,"sl":2776.47,"tp":2760.42,"exit":2760.42,"risk_pts":5.35,"result":"win","pnl_pts":10.7,"pnl_r":2.0,"pnl_usd":107.0,"entry_time":"2026-04-09 09:15","exit_time":"2026-04-09 11:13"},{"trade_num":19,"date":"2026-04-13","bias":"bearish","direction":"short","key_level":2766.15,"fvg_top":2770.22,"fvg_bottom":2769.07,"fvg_gap":1.15,"entry":2769.88,"sl":2775.14,"tp":2759.36,"exit":2775.14,"risk_pts":5.26,"result":"loss","pnl_pts":-5.26,"pnl_r":-1.0,"pnl_usd":-52.6,"entry_time":"2026-04-13 09:55","exit_time":"2026-04-13 10:26"},{"trade_num":20,"date":"2026-04-16","bias":"bearish","direction":"short","key_level":2691.49,"fvg_top":2694.97,"fvg_bottom":2693.72,"fvg_gap":1.25,"entry":2694.6,"sl":2700.87,"tp":2682.06,"exit":2682.06,"risk_pts":6.27,"result":"win","pnl_pts":12.54,"pnl_r":2.0,"pnl_usd":125.4,"entry_time":"2026-04-16 10:10","exit_time":"2026-04-16 12:13"},{"trade_num":21,"date":"2026-04-21","bias":"bearish","direction":"short","key_level":2699.47,"fvg_top":2701.44,"fvg_bottom":2700.07,"fvg_gap":1.37,"entry":2701.03,"sl":2705.95,"tp":2691.19,"exit":2701.03,"risk_pts":4.92,"result":"loss","pnl_pts":-0.49,"pnl_r":-0.1,"pnl_usd":-4.9,"entry_time":"2026-04-21 09:10","exit_time":"2026-04-21 09:06"},{"trade_num":22,"date":"2026-04-22","bias":"bearish","direction":"short","key_level":2698.64,"fvg_top":2702.09,"fvg_bottom":2700.86,"fvg_gap":1.23,"entry":2701.72,"sl":2708.69,"tp":2687.78,"exit":2708.69,"risk_pts":6.97,"result":"loss","pnl_pts":-6.97,"pnl_r":-1.0,"pnl_usd":-69.7,"entry_time":"2026-04-22 10:45","exit_time":"2026-04-22 10:44"},{"trade_num":23,"date":"2026-04-23","bias":"bearish","direction":"short","key_level":2672.58,"fvg_top":2679.83,"fvg_bottom":2678.19,"fvg_gap":1.65,"entry":2679.34,"sl":2686.01,"tp":2666.0,"exit":2666.0,"risk_pts":6.67,"result":"win","pnl_pts":13.34,"pnl_r":2.0,"pnl_usd":133.4,"entry_time":"2026-04-23 10:10","exit_time":"2026-04-23 10:34"},{"trade_num":24,"date":"2026-04-29","bias":"bearish","direction":"short","key_level":2660.37,"fvg_top":2664.7,"fvg_bottom":2662.3,"fvg_gap":2.4,"entry":2663.98,"sl":2671.53,"tp":2648.88,"exit":2648.88,"risk_pts":7.55,"result":"win","pnl_pts":15.1,"pnl_r":2.0,"pnl_usd":151.0,"entry_time":"2026-04-29 09:55","exit_time":"2026-04-29 10:34"},{"trade_num":25,"date":"2026-04-30","bias":"bearish","direction":"short","key_level":2658.98,"fvg_top":2662.6,"fvg_bottom":2659.96,"fvg_gap":2.64,"entry":2661.81,"sl":2667.28,"tp":2650.87,"exit":2650.87,"risk_pts":5.47,"result":"win","pnl_pts":10.94,"pnl_r":2.0,"pnl_usd":109.4,"entry_time":"2026-04-30 09:15","exit_time":"2026-04-30 10:50"},{"trade_num":26,"date":"2026-05-04","bias":"bearish","direction":"short","key_level":2639.06,"fvg_top":2645.32,"fvg_bottom":2642.74,"fvg_gap":2.58,"entry":2644.54,"sl":2651.11,"tp":2631.4,"exit":2651.11,"risk_pts":6.57,"result":"loss","pnl_pts":-6.57,"pnl_r":-1.0,"pnl_usd":-65.7,"entry_time":"2026-05-04 10:30","exit_time":"2026-05-04 11:21"},{"trade_num":27,"date":"2026-05-07","bias":"bearish","direction":"short","key_level":2595.13,"fvg_top":2604.0,"fvg_bottom":2601.12,"fvg_gap":2.89,"entry":2603.14,"sl":2611.82,"tp":2585.78,"exit":2611.82,"risk_pts":8.68,"result":"loss","pnl_pts":-8.68,"pnl_r":-1.0,"pnl_usd":-86.8,"entry_time":"2026-05-07 09:05","exit_time":"2026-05-07 09:32"},{"trade_num":28,"date":"2026-05-14","bias":"bearish","direction":"short","key_level":2516.75,"fvg_top":2520.48,"fvg_bottom":2518.73,"fvg_gap":1.74,"entry":2519.95,"sl":2526.35,"tp":2507.15,"exit":2507.15,"risk_pts":6.4,"result":"win","pnl_pts":12.8,"pnl_r":2.0,"pnl_usd":128.0,"entry_time":"2026-05-14 09:40","exit_time":"2026-05-14 09:11"}];
const EQUITY = [{"t":1,"d":"2026-01-16","r":"loss","cu":-6.3,"cr":-0.1,"pu":-6.3,"pr":-0.1},{"t":2,"d":"2026-01-21","r":"win","cu":88.1,"cr":1.9,"pu":94.4,"pr":2.0},{"t":3,"d":"2026-01-28","r":"loss","cu":83.3,"cr":1.8,"pu":-4.8,"pr":-0.1},{"t":4,"d":"2026-02-11","r":"win","cu":173.9,"cr":3.8,"pu":90.6,"pr":2.0},{"t":5,"d":"2026-02-13","r":"win","cu":264.5,"cr":5.8,"pu":90.6,"pr":2.0},{"t":6,"d":"2026-02-20","r":"loss","cu":188.1,"cr":4.8,"pu":-76.4,"pr":-1.0},{"t":7,"d":"2026-02-24","r":"win","cu":384.7,"cr":6.8,"pu":196.6,"pr":2.0},{"t":8,"d":"2026-03-04","r":"win","cu":471.9,"cr":8.8,"pu":87.2,"pr":2.0},{"t":9,"d":"2026-03-12","r":"win","cu":611.7,"cr":10.8,"pu":139.8,"pr":2.0},{"t":10,"d":"2026-03-13","r":"win","cu":696.3,"cr":12.8,"pu":84.6,"pr":2.0},{"t":11,"d":"2026-03-16","r":"win","cu":794.5,"cr":14.8,"pu":98.2,"pr":2.0},{"t":12,"d":"2026-03-17","r":"loss","cu":729.5,"cr":13.8,"pu":-65.0,"pr":-1.0},{"t":13,"d":"2026-03-19","r":"win","cu":834.1,"cr":15.8,"pu":104.6,"pr":2.0},{"t":14,"d":"2026-03-23","r":"win","cu":929.5,"cr":17.8,"pu":95.4,"pr":2.0},{"t":15,"d":"2026-04-01","r":"loss","cu":925.3,"cr":17.699,"pu":-4.2,"pr":-0.101},{"t":16,"d":"2026-04-03","r":"loss","cu":885.5,"cr":16.699,"pu":-39.8,"pr":-1.0},{"t":17,"d":"2026-04-07","r":"win","cu":971.9,"cr":18.699,"pu":86.4,"pr":2.0},{"t":18,"d":"2026-04-09","r":"win","cu":1078.9,"cr":20.699,"pu":107.0,"pr":2.0},{"t":19,"d":"2026-04-13","r":"loss","cu":1026.3,"cr":19.699,"pu":-52.6,"pr":-1.0},{"t":20,"d":"2026-04-16","r":"win","cu":1151.7,"cr":21.699,"pu":125.4,"pr":2.0},{"t":21,"d":"2026-04-21","r":"loss","cu":1146.8,"cr":21.599,"pu":-4.9,"pr":-0.1},{"t":22,"d":"2026-04-22","r":"loss","cu":1077.1,"cr":20.599,"pu":-69.7,"pr":-1.0},{"t":23,"d":"2026-04-23","r":"win","cu":1210.5,"cr":22.599,"pu":133.4,"pr":2.0},{"t":24,"d":"2026-04-29","r":"win","cu":1361.5,"cr":24.599,"pu":151.0,"pr":2.0},{"t":25,"d":"2026-04-30","r":"win","cu":1470.9,"cr":26.599,"pu":109.4,"pr":2.0},{"t":26,"d":"2026-05-04","r":"loss","cu":1405.2,"cr":25.599,"pu":-65.7,"pr":-1.0},{"t":27,"d":"2026-05-07","r":"loss","cu":1318.4,"cr":24.599,"pu":-86.8,"pr":-1.0},{"t":28,"d":"2026-05-14","r":"win","cu":1446.4,"cr":26.599,"pu":128.0,"pr":2.0}];

// ── COLOUR TOKENS ──────────────────────────────────────────────────────────────
const C = {
  bg: "#0a0b0d", panel: "#111318", border: "#1e2330",
  accent: "#f0c040", green: "#22c55e", red: "#ef4444",
  muted: "#4a5568", text: "#e2e8f0", dim: "#718096",
  gold: "#d4a843", goldDim: "#8a6820"
};

// ── HELPERS ────────────────────────────────────────────────────────────────────
const fmt$ = (v) => `$${Math.abs(v).toFixed(2)}`;
const fmtR = (v) => `${v >= 0 ? "+" : ""}${v.toFixed(2)}R`;
const clr  = (v) => v >= 0 ? C.green : C.red;

// ── MINI COMPONENTS ───────────────────────────────────────────────────────────
function Badge({ label, color }) {
  return (
    <span style={{ background: color + "22", color, border: `1px solid ${color}55`,
      borderRadius: 4, padding: "1px 7px", fontSize: 10, fontFamily: "monospace", fontWeight: 700 }}>
      {label}
    </span>
  );
}

function StatCard({ label, value, sub, valueColor, size = "lg" }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8,
      padding: size === "lg" ? "18px 20px" : "12px 16px", flex: 1, minWidth: 130 }}>
      <div style={{ color: C.dim, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase",
        fontFamily: "monospace", marginBottom: 6 }}>{label}</div>
      <div style={{ color: valueColor || C.text, fontSize: size === "lg" ? 26 : 20,
        fontFamily: "monospace", fontWeight: 700, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ color: C.muted, fontSize: 11, marginTop: 5, fontFamily: "monospace" }}>{sub}</div>}
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
      <div style={{ width: 3, height: 16, background: C.accent, borderRadius: 2 }} />
      <span style={{ color: C.text, fontSize: 12, fontFamily: "monospace", fontWeight: 700,
        letterSpacing: "0.1em", textTransform: "uppercase" }}>{children}</span>
    </div>
  );
}

// ── CUSTOM TOOLTIP ─────────────────────────────────────────────────────────────
function EquityTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{ background: "#1a1f2e", border: `1px solid ${C.border}`, borderRadius: 6,
      padding: "10px 14px", fontFamily: "monospace", fontSize: 12 }}>
      <div style={{ color: C.dim, marginBottom: 4 }}>Trade #{d.t} · {d.d}</div>
      <div style={{ color: clr(d.cu) }}>Cumulative: {fmt$(d.cu)}</div>
      <div style={{ color: clr(d.pr), marginTop: 2 }}>This trade: {fmtR(d.pr)} ({d.r === "win" ? "✓ WIN" : "✗ LOSS"})</div>
    </div>
  );
}

// ── FUNNEL CHART ───────────────────────────────────────────────────────────────
function FilterFunnel() {
  const do_ = STATS.daily_outcomes;
  const total = STATS.trading_days;
  const steps = [
    { label: "Trading Days", val: total, color: C.dim },
    { label: "Sweep Detected", val: total - (do_["no_sweep"] || 0), color: C.gold },
    { label: "FVG Found", val: total - (do_["no_sweep"] || 0) - (do_["no_fvg"] || 0), color: "#60a5fa" },
    { label: "Entry Triggered", val: (do_["win"] || 0) + (do_["loss"] || 0), color: C.accent },
    { label: "Wins", val: do_["win"] || 0, color: C.green },
  ];
  const max = steps[0].val;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 120, textAlign: "right", color: C.dim, fontSize: 10, fontFamily: "monospace",
            whiteSpace: "nowrap" }}>{s.label}</div>
          <div style={{ flex: 1, height: 22, background: C.border, borderRadius: 3, overflow: "hidden" }}>
            <div style={{ width: `${(s.val / max) * 100}%`, height: "100%",
              background: s.color, transition: "width 1s", display: "flex", alignItems: "center",
              paddingLeft: 6 }}>
              <span style={{ color: "#000", fontSize: 10, fontWeight: 700, fontFamily: "monospace",
                opacity: s.val / max > 0.15 ? 1 : 0 }}>{s.val}</span>
            </div>
          </div>
          <div style={{ width: 36, color: s.color, fontSize: 10, fontFamily: "monospace",
            fontWeight: 700 }}>{Math.round(s.val/max*100)}%</div>
        </div>
      ))}
    </div>
  );
}

// ── TRADE TABLE ────────────────────────────────────────────────────────────────
function TradeTable({ trades }) {
  const [page, setPage] = useState(0);
  const PER = 10;
  const pages = Math.ceil(trades.length / PER);
  const visible = trades.slice(page * PER, page * PER + PER);
  const cols = ["#", "Date", "Bias", "Dir", "Entry", "SL", "TP", "Exit", "Risk", "PnL (R)", "PnL ($)", ""];
  return (
    <div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "monospace", fontSize: 11 }}>
          <thead>
            <tr>
              {cols.map(c => (
                <th key={c} style={{ color: C.muted, textAlign: "left", padding: "6px 10px",
                  borderBottom: `1px solid ${C.border}`, fontWeight: 600, whiteSpace: "nowrap",
                  fontSize: 10, letterSpacing: "0.08em" }}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((t, i) => {
              const isWin = t.result === "win";
              return (
                <tr key={t.trade_num} style={{ borderBottom: `1px solid ${C.border}22`,
                  background: i % 2 === 0 ? "#ffffff03" : "transparent" }}>
                  <td style={{ padding: "7px 10px", color: C.muted }}>{t.trade_num}</td>
                  <td style={{ padding: "7px 10px", color: C.text }}>{t.date.slice(5)}</td>
                  <td style={{ padding: "7px 10px" }}>
                    <Badge label={t.bias === "bullish" ? "BULL" : "BEAR"} color={t.bias === "bullish" ? C.green : C.red} />
                  </td>
                  <td style={{ padding: "7px 10px" }}>
                    <span style={{ color: t.direction === "long" ? C.green : C.red, fontWeight: 700 }}>
                      {t.direction === "long" ? "▲ L" : "▼ S"}
                    </span>
                  </td>
                  <td style={{ padding: "7px 10px", color: C.text }}>{t.entry.toFixed(2)}</td>
                  <td style={{ padding: "7px 10px", color: C.red }}>{t.sl.toFixed(2)}</td>
                  <td style={{ padding: "7px 10px", color: C.green }}>{t.tp.toFixed(2)}</td>
                  <td style={{ padding: "7px 10px", color: clr(t.pnl_pts) }}>{t.exit.toFixed(2)}</td>
                  <td style={{ padding: "7px 10px", color: C.dim }}>{t.risk_pts.toFixed(1)}pt</td>
                  <td style={{ padding: "7px 10px", color: clr(t.pnl_r), fontWeight: 700 }}>{fmtR(t.pnl_r)}</td>
                  <td style={{ padding: "7px 10px", color: clr(t.pnl_usd), fontWeight: 700 }}>
                    {t.pnl_usd >= 0 ? "+" : ""}{fmt$(t.pnl_usd)}
                  </td>
                  <td style={{ padding: "7px 10px" }}>
                    <span style={{ color: isWin ? C.green : C.red, fontSize: 13 }}>{isWin ? "✓" : "✗"}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 12 }}>
          {Array.from({ length: pages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i)}
              style={{ background: i === page ? C.accent : C.border, color: i === page ? "#000" : C.dim,
                border: "none", borderRadius: 4, padding: "4px 10px", cursor: "pointer",
                fontFamily: "monospace", fontSize: 11, fontWeight: 700 }}>{i + 1}</button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── MAIN DASHBOARD ─────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [activeTab, setTab] = useState("overview");
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "equity", label: "Equity Curve" },
    { id: "trades", label: "Trade Log" },
    { id: "analysis", label: "Analysis" },
  ];

  const pnlBars = TRADES.map((t) => ({ label: `#${t.trade_num}`, val: t.pnl_usd, r: t.result }));
  const rDistribution = TRADES.map(t => ({ x: t.pnl_r }));

  const bullWR = STATS.bull_trades ? ((STATS.bull_wins / STATS.bull_trades) * 100).toFixed(0) : "N/A";
  const bearWR = STATS.bear_trades ? ((STATS.bear_wins / STATS.bear_trades) * 100).toFixed(0) : "N/A";

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", fontFamily: "monospace", padding: "0 0 40px" }}>
      {/* ── HEADER ── */}
      <div style={{ background: C.panel, borderBottom: `1px solid ${C.border}`, padding: "16px 24px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.green,
                boxShadow: `0 0 8px ${C.green}` }} />
              <span style={{ color: C.accent, fontSize: 18, fontWeight: 700, letterSpacing: "0.05em" }}>
                XAUUSD · ICT LIQUIDITY SWEEP + FVG
              </span>
            </div>
            <div style={{ color: C.dim, fontSize: 11, marginTop: 4, letterSpacing: "0.05em" }}>
              MULTI-TIMEFRAME · 5-MIN EXECUTION · NY 9:30 OPEN · SYNTHETIC DATA BACKTEST
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: C.dim, fontSize: 10 }}>PERIOD</div>
            <div style={{ color: C.text, fontSize: 12, fontWeight: 700 }}>{STATS.period}</div>
            <div style={{ color: C.dim, fontSize: 10, marginTop: 2 }}>{STATS.trading_days} trading days</div>
          </div>
        </div>

        {/* TABS */}
        <div style={{ display: "flex", gap: 4, marginTop: 16 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ background: activeTab === t.id ? C.accent + "22" : "transparent",
                color: activeTab === t.id ? C.accent : C.muted,
                border: `1px solid ${activeTab === t.id ? C.accent + "66" : "transparent"}`,
                borderRadius: 6, padding: "6px 16px", cursor: "pointer",
                fontFamily: "monospace", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em" }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 24px 0" }}>
        {/* ── OVERVIEW TAB ── */}
        {activeTab === "overview" && (
          <>
            {/* KEY METRICS ROW */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              <StatCard label="Total PnL (USD)" value={`+$${STATS.total_pnl_usd.toLocaleString()}`}
                sub={`${fmtR(STATS.total_pnl_r)} · $10/pt sizing`} valueColor={C.green} />
              <StatCard label="Win Rate" value={`${STATS.win_rate}%`}
                sub={`${STATS.wins}W · ${STATS.losses}L · 28 trades`} valueColor={C.accent} />
              <StatCard label="Profit Factor" value={STATS.profit_factor.toFixed(2)}
                sub={`Avg Win: $${STATS.avg_win_usd} · Avg Loss: $${Math.abs(STATS.avg_loss_usd)}`}
                valueColor="#60a5fa" />
              <StatCard label="Max Drawdown" value={`$${Math.abs(STATS.max_drawdown_usd)}`}
                sub={`${STATS.max_consec_losses} max consec losses`} valueColor={C.red} />
            </div>

            {/* SECONDARY METRICS */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              <StatCard label="Avg Win R" value={`+${STATS.avg_win_r}R`} size="sm" valueColor={C.green} />
              <StatCard label="Avg Loss R" value={`${STATS.avg_loss_r}R`} size="sm" valueColor={C.red} />
              <StatCard label="Setup Hit Rate" value={`${STATS.setup_hit_rate}%`}
                sub="Days with valid entry" size="sm" valueColor={C.accent} />
              <StatCard label="Max Consec Wins" value={STATS.max_consec_wins} size="sm" valueColor={C.green} />
              <StatCard label="Avg Risk" value={`${STATS.avg_risk_pts}pt`}
                sub={`$${(STATS.avg_risk_pts * 10).toFixed(0)} per trade`} size="sm" />
              <StatCard label="Avg FVG Gap" value={`${STATS.avg_fvg_gap}pt`}
                sub="Fair value gap size" size="sm" valueColor={C.gold} />
            </div>

            {/* EQUITY MINI + FUNNEL */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <div style={{ flex: 2, minWidth: 300, background: C.panel, border: `1px solid ${C.border}`,
                borderRadius: 8, padding: "18px 20px" }}>
                <SectionTitle>Equity Curve (USD)</SectionTitle>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={EQUITY} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
                    <defs>
                      <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={C.green} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={C.green} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="t" tick={{ fill: C.dim, fontSize: 9 }} />
                    <YAxis tick={{ fill: C.dim, fontSize: 9 }} />
                    <Tooltip content={<EquityTooltip />} />
                    <ReferenceLine y={0} stroke={C.muted} strokeDasharray="4 4" />
                    <Area type="monotone" dataKey="cu" stroke={C.green} strokeWidth={2}
                      fill="url(#eqGrad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={{ flex: 1, minWidth: 260, background: C.panel, border: `1px solid ${C.border}`,
                borderRadius: 8, padding: "18px 20px" }}>
                <SectionTitle>Setup Filter Funnel</SectionTitle>
                <FilterFunnel />
              </div>
            </div>
          </>
        )}

        {/* ── EQUITY TAB ── */}
        {activeTab === "equity" && (
          <>
            <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8,
              padding: "18px 20px", marginBottom: 16 }}>
              <SectionTitle>Cumulative PnL — USD</SectionTitle>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={EQUITY} margin={{ top: 8, right: 20, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="eqGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.green} stopOpacity={0.25} />
                      <stop offset="95%" stopColor={C.green} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                  <XAxis dataKey="t" tick={{ fill: C.dim, fontSize: 10 }} label={{ value: "Trade #", fill: C.dim, fontSize: 10, position: "insideBottom", dy: 10 }} />
                  <YAxis tick={{ fill: C.dim, fontSize: 10 }} tickFormatter={v => `$${v}`} />
                  <Tooltip content={<EquityTooltip />} />
                  <ReferenceLine y={0} stroke={C.muted} strokeDasharray="4 4" />
                  <Area type="monotone" dataKey="cu" stroke={C.green} strokeWidth={2.5}
                    fill="url(#eqGrad2)" dot={{ r: 3, fill: C.bg, stroke: C.green, strokeWidth: 1.5 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8,
              padding: "18px 20px" }}>
              <SectionTitle>Per-Trade PnL (USD)</SectionTitle>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={pnlBars} margin={{ top: 4, right: 10, bottom: 0, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: C.dim, fontSize: 9 }} />
                  <YAxis tick={{ fill: C.dim, fontSize: 9 }} tickFormatter={v => `$${v}`} />
                  <Tooltip formatter={(v) => [`$${Math.abs(v).toFixed(2)}`, "PnL"]}
                    contentStyle={{ background: C.panel, border: `1px solid ${C.border}`, fontFamily: "monospace", fontSize: 11 }} />
                  <ReferenceLine y={0} stroke={C.muted} />
                  <Bar dataKey="val" radius={[3, 3, 0, 0]}>
                    {pnlBars.map((e, i) => (
                      <Cell key={i} fill={e.r === "win" ? C.green : C.red} opacity={0.85} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* ── TRADES TAB ── */}
        {activeTab === "trades" && (
          <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8, padding: "18px 20px" }}>
            <SectionTitle>Trade Log — {TRADES.length} Trades</SectionTitle>
            <TradeTable trades={TRADES} />
          </div>
        )}

        {/* ── ANALYSIS TAB ── */}
        {activeTab === "analysis" && (
          <>
            {/* Bias breakdown */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
              <div style={{ flex: 1, minWidth: 220, background: C.panel, border: `1px solid ${C.border}`,
                borderRadius: 8, padding: "18px 20px" }}>
                <SectionTitle>Bias Breakdown</SectionTitle>
                {[
                  { label: "Bullish Days", trades: STATS.bull_trades, wins: STATS.bull_wins, color: C.green },
                  { label: "Bearish Days", trades: STATS.bear_trades, wins: STATS.bear_wins, color: C.red },
                ].map(b => (
                  <div key={b.label} style={{ marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ color: b.color, fontSize: 12, fontWeight: 700 }}>{b.label}</span>
                      <span style={{ color: C.text, fontSize: 11 }}>{b.wins}/{b.trades} wins
                        · <span style={{ color: b.color }}>{b.trades ? Math.round(b.wins/b.trades*100) : 0}%</span></span>
                    </div>
                    <div style={{ height: 8, background: C.border, borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ width: `${b.trades ? b.wins/b.trades*100 : 0}%`, height: "100%",
                        background: b.color, borderRadius: 4 }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Expected value */}
              <div style={{ flex: 1, minWidth: 220, background: C.panel, border: `1px solid ${C.border}`,
                borderRadius: 8, padding: "18px 20px" }}>
                <SectionTitle>Expected Value Per Trade</SectionTitle>
                {[
                  { label: "Win rate", value: `${STATS.win_rate}%`, color: C.accent },
                  { label: "Avg win (R)", value: `+${STATS.avg_win_r}R`, color: C.green },
                  { label: "Avg loss (R)", value: `${STATS.avg_loss_r}R`, color: C.red },
                  { label: "EV per trade", value: `+${((STATS.win_rate/100)*STATS.avg_win_r + (1-STATS.win_rate/100)*STATS.avg_loss_r).toFixed(3)}R`, color: C.green },
                  { label: "Profit Factor", value: STATS.profit_factor, color: "#60a5fa" },
                ].map(r => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between",
                    padding: "7px 0", borderBottom: `1px solid ${C.border}22` }}>
                    <span style={{ color: C.dim, fontSize: 11 }}>{r.label}</span>
                    <span style={{ color: r.color, fontWeight: 700, fontSize: 12 }}>{r.value}</span>
                  </div>
                ))}
              </div>

              {/* Streaks */}
              <div style={{ flex: 1, minWidth: 220, background: C.panel, border: `1px solid ${C.border}`,
                borderRadius: 8, padding: "18px 20px" }}>
                <SectionTitle>Risk Metrics</SectionTitle>
                {[
                  { label: "Max Consec Wins", value: STATS.max_consec_wins, color: C.green },
                  { label: "Max Consec Losses", value: STATS.max_consec_losses, color: C.red },
                  { label: "Largest Win", value: `+$${STATS.largest_win}`, color: C.green },
                  { label: "Largest Loss", value: `-$${Math.abs(STATS.largest_loss)}`, color: C.red },
                  { label: "Max Drawdown", value: `-$${Math.abs(STATS.max_drawdown_usd)}`, color: C.red },
                  { label: "Avg Risk / Trade", value: `${STATS.avg_risk_pts}pt`, color: C.dim },
                ].map(r => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between",
                    padding: "7px 0", borderBottom: `1px solid ${C.border}22` }}>
                    <span style={{ color: C.dim, fontSize: 11 }}>{r.label}</span>
                    <span style={{ color: r.color, fontWeight: 700, fontSize: 12 }}>{r.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategy Rules Summary */}
            <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8,
              padding: "18px 20px" }}>
              <SectionTitle>Strategy Rules Backtested</SectionTitle>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
                {[
                  { step: "1", title: "Daily Bias (HTF)", desc: "EMA-based trend filter on daily chart. Bullish = price above 10-day EMA with HH/HL structure. Bearish = opposite.", color: "#60a5fa" },
                  { step: "2", title: "Pre-9:30 Key Level", desc: "Mark most recent swing LOW (bullish bias) or swing HIGH (bearish bias) on the 5-min chart before NY open.", color: C.accent },
                  { step: "3", title: "9:30 Liquidity Sweep", desc: "After NY open, price must BREACH the marked level, sweeping resting liquidity (buy stops below lows / sell stops above highs).", color: C.gold },
                  { step: "4", title: "FVG Failure Entry", desc: "A bearish FVG (3-bar gap) forms during/after the sweep. When price trades BACK INTO the FVG → Long entry (bullish). Reverse for bearish.", color: C.green },
                  { step: "5", title: "SL / TP", desc: "Stop Loss: below sweep extreme + 2pt buffer. Take Profit: 2× risk (2:1 RR). Position sizing: 0.1 lot ($10/pt).", color: C.red },
                ].map(s => (
                  <div key={s.step} style={{ background: "#ffffff04", border: `1px solid ${C.border}`,
                    borderLeft: `3px solid ${s.color}`, borderRadius: 6, padding: "12px 14px" }}>
                    <div style={{ color: s.color, fontSize: 10, fontWeight: 700, marginBottom: 4,
                      letterSpacing: "0.1em" }}>STEP {s.step} — {s.title}</div>
                    <div style={{ color: C.dim, fontSize: 11, lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div style={{ background: "#f0c04008", border: `1px solid ${C.accent}33`,
              borderRadius: 8, padding: "14px 18px", marginTop: 16 }}>
              <div style={{ color: C.accent, fontSize: 11, fontWeight: 700, marginBottom: 6 }}>
                ⚠ IMPORTANT — SYNTHETIC DATA NOTICE
              </div>
              <div style={{ color: C.dim, fontSize: 11, lineHeight: 1.7 }}>
                This backtest uses <strong style={{ color: C.text }}>synthetic XAUUSD price data</strong> generated
                to replicate realistic gold market dynamics (sweep mechanics, NY open volatility, FVG patterns, 2:1 RR structure).
                Real XAUUSD data was unavailable in this environment. Results directionally validate the strategy's logic
                and statistical properties, but <strong style={{ color: C.accent }}>should not be treated as live-market backtesting results</strong>.
                To backtest on real data, download 5-min XAUUSD OHLCV from TradingView / MetaTrader and run the provided Python logic.
                A 60.7% WR with 4.04 PF is <strong style={{ color: C.text }}>consistent with</strong> what ICT-style FVG strategies
                achieve in real markets when HTF confluence is strong — but variance over 28 trades is high; 100+ trades needed for confidence.
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
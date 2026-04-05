import { useMemo } from "react";
import { useApp } from "../context/AppContext";

export default function BalanceTrend() {
  const { state } = useApp();

  const chartData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar"];
    const prefixes = ["2025-01", "2025-02", "2025-03"];

    return prefixes.map((prefix, i) => {
      const txs = state.transactions.filter((t) => t.date.startsWith(prefix));
      const income = txs.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
      const expense = txs.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
      return { month: months[i], income, expense, net: income - expense };
    });
  }, [state.transactions]);

  const maxVal = Math.max(...chartData.map((d) => Math.max(d.income, d.expense))) * 1.2 || 100000;

  const toY = (val, h) => h - (val / maxVal) * h;
  const W = 500;
  const H = 180;
  const padL = 60;
  const padR = 20;
  const padT = 20;
  const padB = 40;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const xPos = (i) => padL + (i / (chartData.length - 1)) * innerW;

  const incomePath = chartData
    .map((d, i) => `${i === 0 ? "M" : "L"} ${xPos(i)} ${padT + toY(d.income, innerH)}`)
    .join(" ");
  const expensePath = chartData
    .map((d, i) => `${i === 0 ? "M" : "L"} ${xPos(i)} ${padT + toY(d.expense, innerH)}`)
    .join(" ");

  const fmt = (n) => n >= 1000 ? "₹" + Math.round(n / 1000) + "k" : "₹" + n;

  return (
    <div className={`rounded-2xl border p-5 ${state.darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-400"}`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          {/* PRIMARY TEXT */}
          <h3 className={`font-semibold text-sm ${state.darkMode ? "text-white" : "text-black"}`}>
            Balance Trend
          </h3>

          {/* HINT TEXT */}
          <p className={`text-xs mt-0.5 ${state.darkMode ? "text-gray-500" : "text-gray-600"}`}>
            3-month overview
          </p>
        </div>

        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-emerald-500">
            <span className="w-3 h-0.5 bg-emerald-500 rounded inline-block"></span> Income
          </span>
          <span className="flex items-center gap-1.5 text-rose-500">
            <span className="w-3 h-0.5 bg-rose-500 rounded inline-block"></span> Expenses
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 200 }}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((r) => {
          const y = padT + r * innerH;
          return (
            <g key={r}>
              <line
                x1={padL}
                x2={W - padR}
                y1={y}
                y2={y}
                stroke={state.darkMode ? "#1f2937" : "#f3f4f6"}
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="9"
                fill={state.darkMode ? "#4b5563" : "#4b5563"} // FIXED (light → darker)
              >
                {fmt(maxVal * (1 - r))}
              </text>
            </g>
          );
        })}

        {/* Income area fill */}
        <path
          d={`${incomePath} L ${xPos(chartData.length - 1)} ${padT + innerH} L ${padL} ${padT + innerH} Z`}
          fill="url(#incomeGrad)"
          opacity="0.15"
        />

        {/* Expense area fill */}
        <path
          d={`${expensePath} L ${xPos(chartData.length - 1)} ${padT + innerH} L ${padL} ${padT + innerH} Z`}
          fill="url(#expenseGrad)"
          opacity="0.15"
        />

        {/* Lines */}
        <path d={incomePath} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={expensePath} fill="none" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Dots + labels */}
        {chartData.map((d, i) => {
          const x = xPos(i);
          const iy = padT + toY(d.income, innerH);
          const ey = padT + toY(d.expense, innerH);
          return (
            <g key={i}>
              <circle cx={x} cy={iy} r="4" fill="#10b981" />
              <circle cx={x} cy={ey} r="4" fill="#f43f5e" />
              <text
                x={x}
                y={padT + innerH + 18}
                textAnchor="middle"
                fontSize="11"
                fill={state.darkMode ? "#6b7280" : "#4b5563"} // FIXED (light → darker)
                fontWeight="600"
              >
                {d.month}
              </text>
            </g>
          );
        })}

        <defs>
          <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Net savings row */}
      <div className="flex gap-3 mt-2">
        {chartData.map((d) => (
          <div key={d.month} className={`flex-1 rounded-xl p-3 ${state.darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
            {/* HINT TEXT */}
            <div className={`text-xs mb-1 ${state.darkMode ? "text-gray-500" : "text-gray-600"}`}>
              {d.month} net
            </div>

            {/* COLORED TEXT (UNCHANGED) */}
            <div className={`text-sm font-bold ${d.net >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
              {d.net >= 0 ? "+" : ""}₹{Math.abs(d.net).toLocaleString("en-IN")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
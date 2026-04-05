import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { categoryColors, categoryIcons } from "../data/mockData";
import toast from "react-hot-toast";

export default function SpendingBreakdown() {
  const { state } = useApp();

  const data = useMemo(() => {
    const map = {};   // Fixed: Removed TypeScript type

    state.transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });

    const total = Object.values(map).reduce((s, v) => s + v, 0);

    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .map(([cat, amt]) => ({
        category: cat,
        amount: amt,
        pct: total > 0 ? (amt / total) * 100 : 0,
        color: categoryColors[cat] || "#94a3b8",
        icon: categoryIcons[cat] || "💸",
      }));
  }, [state.transactions]);

  const cx = 80, cy = 80, r = 60, stroke = 28;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  // Enhanced Toast with better UX
  const showSpendingToast = (d) => {
    toast.success(
      <div className="flex flex-col gap-1 min-w-[200px]">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{d.icon}</span>
          <span className="font-semibold text-base">{d.category}</span>
        </div>

        <div className="mt-1 text-lg font-medium">
          ₹{d.amount.toLocaleString("en-IN")}
        </div>

        <div className="flex justify-between text-xs mt-2 pt-2 border-t border-gray-400 dark:border-gray-700">
          <span className="text-gray-500">of total spending</span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            {d.pct.toFixed(1)}%
          </span>
        </div>
      </div>,
      {
        duration: 4500,
        position: "top-center",
        style: {
          background: state.darkMode ? "#1f2937" : "#ffffff",
          color: state.darkMode ? "#f3f4f6" : "#111827",
          border: `2px solid ${d.color}`,
          padding: "14px 18px",
          borderRadius: "14px",
          boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
        },
        icon: "📈",
      }
    );
  };

  return (
    <div className={`rounded-2xl border p-7 ${
      state.darkMode
        ? "bg-gray-900 border-gray-800"
        : "bg-white border-gray-400 shadow-sm"
    }`}>
      <div className="mb-4">
        <h3 className={`font-semibold text-sm ${state.darkMode ? "text-white" : "text-black"}`}>
          Spending Breakdown
        </h3>
        <p className={`text-xs mt-0.5 ${state.darkMode ? "text-gray-500" : "text-gray-600"}`}>
          By category (all time) • Click slice or legend for details
        </p>
      </div>

      <div className="flex gap-4 items-center mt-14">
        {/* Donut Chart */}
        <div className="flex-shrink-0">
          <svg width="160" height="160" viewBox="0 0 160 160">
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={state.darkMode ? "#1f2937" : "#f3f4f6"}
              strokeWidth={stroke}
            />

            {data.map((d, i) => {
              const dashLen = (d.pct / 100) * circumference;
              const dashGap = circumference - dashLen;
              const rotation = -90 + (offset / 100) * 360;
              offset += d.pct;

              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={d.color}
                  strokeWidth={stroke}
                  strokeDasharray={`${dashLen} ${dashGap}`}
                  transform={`rotate(${rotation} ${cx} ${cy})`}
                  onClick={() => showSpendingToast(d)}
                  style={{
                    cursor: "pointer",
                    transition: "stroke-width 0.2s ease",
                  }}
                />
              );
            })}

            <text
              x={cx}
              y={cy - 6}
              textAnchor="middle"
              fontSize="11"
              fill={state.darkMode ? "#9ca3af" : "#4b5563"}
            >
              Total
            </text>
            <text
              x={cx}
              y={cy + 12}
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill={state.darkMode ? "#f9fafb" : "#000"}
            >
              ₹{(data.reduce((s, d) => s + d.amount, 0) / 1000).toFixed(0)}k
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2.5 flex-1">
          {data.slice(0, 6).map((d) => (
            <div
              key={d.category}
              onClick={() => showSpendingToast(d)}
              className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-all group"
            >
              <div
                className="w-3 h-3 rounded-full flex-shrink-0 transition-transform group-hover:scale-125"
                style={{ backgroundColor: d.color }}
              />

              <span className={`text-sm flex-1 truncate ${
                state.darkMode ? "text-gray-300" : "text-gray-700"
              }`}>
                {d.icon} {d.category}
              </span>

              <span className={`text-sm font-semibold tabular-nums ${
                state.darkMode ? "text-gray-200" : "text-gray-800"
              }`}>
                {d.pct.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { categoryColors, categoryIcons } from "../data/mockData";

export default function InsightsPage() {
  const { state } = useApp();

  const insights = useMemo(() => {
    const txs = state.transactions;

    const catMap = {};
    txs.filter((t) => t.type === "expense").forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1]);

    const months = [
      { label: "January", prefix: "2025-01" },
      { label: "February", prefix: "2025-02" },
      { label: "March", prefix: "2025-03" },
    ];

    const monthly = months.map(({ label, prefix }) => {
      const m = txs.filter((t) => t.date.startsWith(prefix));
      const income = m.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
      const expense = m.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
      return { label, income, expense, net: income - expense };
    });

    const totalIncome = txs.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const totalExpense = txs.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const avgMonthlyExpense = totalExpense / 3;

    const freqMap = {};
    txs.filter((t) => t.type === "expense").forEach((t) => {
      freqMap[t.category] = (freqMap[t.category] || 0) + 1;
    });
    const topFreq = Object.entries(freqMap).sort((a, b) => b[1] - a[1])[0];

    return { topCat, monthly, totalIncome, totalExpense, avgMonthlyExpense, topFreq };
  }, [state.transactions]);

  const maxBar = Math.max(...insights.monthly.map((m) => Math.max(m.income, m.expense)));

  return (
    <div className="space-y-5">
      <div>
        {/* PRIMARY TEXT */}
        <h2 className={`font-bold text-xl ${state.darkMode ? "text-white" : "text-black"}`}>
          Insights
        </h2>

        {/* HINT TEXT */}
        <p className={`text-xs mt-0.5 ${state.darkMode ? "text-gray-500" : "text-gray-600"}`}>
          Patterns and observations from your spending
        </p>
      </div>

      {/* Key insight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            title: "Top Spending Category",
            value: insights.topCat[0]?.[0] || "N/A",
            sub: insights.topCat[0] ? `₹${insights.topCat[0][1].toLocaleString("en-IN")} total` : "",
            icon: insights.topCat[0] ? categoryIcons[insights.topCat[0][0]] : "❓",
            bg: state.darkMode ? "bg-amber-950/30 border-amber-800/40" : "bg-amber-50 border-amber-400",
            textColor: "text-amber-600 dark:text-amber-400",
          },
          {
            title: "Avg Monthly Expense",
            value: "₹" + Math.round(insights.avgMonthlyExpense).toLocaleString("en-IN"),
            sub: "Over last 3 months",
            icon: "📊",
            bg: state.darkMode ? "bg-blue-950/30 border-blue-800/40" : "bg-blue-50 border-blue-400",
            textColor: "text-blue-600 dark:text-blue-400",
          },
          {
            title: "Most Frequent Category",
            value: insights.topFreq?.[0] || "N/A",
            sub: insights.topFreq ? `${insights.topFreq[1]} transactions` : "",
            icon: insights.topFreq ? categoryIcons[insights.topFreq[0]] : "❓",
            bg: state.darkMode ? "bg-violet-950/30 border-violet-800/40" : "bg-violet-50 border-violet-400",
            textColor: "text-violet-600 dark:text-violet-400",
          },
        ].map((c) => (
          <div key={c.title} className={`rounded-2xl border p-5 ${c.bg}`}>
            <div className="text-2xl mb-3">{c.icon}</div>

            {/* COLORED TEXT (UNCHANGED) */}
            <div className={`text-xl font-bold mb-1 ${c.textColor}`}>{c.value}</div>

            {/* SECONDARY TEXT */}
            <div className={`text-xs font-medium mb-0.5 ${state.darkMode ? "text-gray-400" : "text-gray-700"}`}>
              {c.title}
            </div>

            {/* HINT TEXT */}
            <div className={`text-xs ${state.darkMode ? "text-gray-600" : "text-gray-600"}`}>
              {c.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Monthly comparison */}
      <div className={`rounded-2xl border p-5 ${state.darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-400"}`}>
        {/* PRIMARY TEXT */}
        <h3 className={`font-semibold text-sm mb-4 ${state.darkMode ? "text-white" : "text-black"}`}>
          Monthly Comparison
        </h3>

        <div className="space-y-4">
          {insights.monthly.map((m) => (
            <div key={m.label}>
              <div className="flex items-center justify-between mb-1.5">
                {/* SECONDARY TEXT */}
                <span className={`text-xs font-medium ${state.darkMode ? "text-gray-400" : "text-gray-700"}`}>
                  {m.label}
                </span>

                {/* COLORED TEXT */}
                <span className={`text-xs font-bold ${m.net >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                  Net: {m.net >= 0 ? "+" : ""}₹{m.net.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="space-y-1.5">
                {/* Income */}
                <div className="flex items-center gap-2">
                  <span className="text-xs w-14 text-emerald-500">Income</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${maxBar > 0 ? (m.income / maxBar) * 100 : 0}%` }} />
                  </div>
                  <span className={`text-xs w-20 text-right ${state.darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    ₹{(m.income / 1000).toFixed(0)}k
                  </span>
                </div>

                {/* Expense */}
                <div className="flex items-center gap-2">
                  <span className="text-xs w-14 text-rose-500">Expense</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div className="h-full bg-rose-500" style={{ width: `${maxBar > 0 ? (m.expense / maxBar) * 100 : 0}%` }} />
                  </div>
                  <span className={`text-xs w-20 text-right ${state.darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    ₹{(m.expense / 1000).toFixed(0)}k
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category breakdown */}
      <div className={`rounded-2xl border p-5 ${state.darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-400"}`}>
        {/* PRIMARY TEXT */}
        <h3 className={`font-semibold text-sm mb-4 ${state.darkMode ? "text-white" : "text-black"}`}>
          Spending Rank by Category
        </h3>

        {insights.topCat.length === 0 ? (
          <div className={`text-sm text-center py-6 ${state.darkMode ? "text-gray-600" : "text-gray-600"}`}>
            No expense data
          </div>
        ) : (
          <div className="space-y-3">
            {insights.topCat.map(([cat, amt], i) => {
              const pct = (amt / insights.topCat[0][1]) * 100;
              return (
                <div key={cat} className="flex items-center gap-3">
                  {/* HINT TEXT */}
                  <span className={`text-xs font-bold w-5 ${state.darkMode ? "text-gray-600" : "text-gray-600"}`}>
                    #{i + 1}
                  </span>

                  <span className="text-base">{categoryIcons[cat] || "💸"}</span>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      {/* SECONDARY TEXT */}
                      <span className={`text-xs font-medium ${state.darkMode ? "text-gray-300" : "text-gray-700"}`}>
                        {cat}
                      </span>

                      {/* COLORED TEXT */}
                      <span className="text-xs font-bold" style={{ color: categoryColors[cat] || "#94a3b8" }}>
                        ₹{amt.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className={`h-1.5 rounded-full ${state.darkMode ? "bg-gray-800" : "bg-gray-100"} overflow-hidden`}>
                      <div
                        className="h-full"
                        style={{ width: `${pct}%`, background: categoryColors[cat] || "#94a3b8" }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
import { useApp } from "../context/AppContext";
import { useMemo } from "react";

function Sparkline({ data, color }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 60, h = 28, pad = 2;

  const pts = data
    .map((v, i) => {
      const x = pad + (i / (data.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - min) / range) * (h - pad * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const area = `${pts} ${w - pad},${h} ${pad},${h}`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={area} fill={color} fillOpacity="0.12" stroke="none" />
    </svg>
  );
}

const CARD_THEMES = {
  balance: {
    bar: "#1D9E75",
    value: "#1D9E75",
    badgeBgLight: "#E1F5EE", badgeTextLight: "#0F6E56",
    badgeBgDark:  "#08504130", badgeTextDark:  "#5DCAA5",
    badgeBorderDark: "#5DCAA540",
  },
  income: {
    bar: "#378ADD",
    value: "#378ADD",
    badgeBgLight: "#E6F1FB", badgeTextLight: "#185FA5",
    badgeBgDark:  "#0C447C30", badgeTextDark:  "#85B7EB",
    badgeBorderDark: "#85B7EB40",
  },
  expense: {
    bar: "#D85A30",
    value: "#D85A30",
    badgeBgLight: "#FAECE7", badgeTextLight: "#993C1D",
    badgeBgDark:  "#71281330", badgeTextDark:  "#F0997B",
    badgeBorderDark: "#F0997B40",
  },
  savings: {
    bar: "#7F77DD",
    value: "#7F77DD",
    badgeBgLight: "#EEEDFE", badgeTextLight: "#3C3489",
    badgeBgDark:  "#3C348930", badgeTextDark:  "#AFA9EC",
    badgeBorderDark: "#AFA9EC40",
  },
};

export default function SummaryCards() {
  const { state } = useApp();
  const dark = state.darkMode;

  const stats = useMemo(() => {
    const txs = state.transactions;

    const byMonth = (prefix) => txs.filter((t) => t.date.startsWith(prefix));

    const monthlyData = ["2025-01", "2025-02", "2025-03"].map((m) => {
      const mt = byMonth(m);
      const inc = mt.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
      const exp = mt.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
      return { inc, exp, net: inc - exp, rate: inc > 0 ? Math.round(((inc - exp) / inc) * 100) : 0 };
    });

    const allIncome  = txs.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const allExpense = txs.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

    const cur  = monthlyData[2];
    const prev = monthlyData[1];

    const pctChange = (c, p) => p > 0 ? Math.round(((c - p) / p) * 100) : 0;

    return {
      balance:       allIncome - allExpense,
      income:        cur.inc,
      expense:       cur.exp,
      savings:       cur.net,
      savingsRate:   cur.rate,
      incomeChange:  pctChange(cur.inc, prev.inc),
      expenseChange: pctChange(cur.exp, prev.exp),
      balanceSpark:  monthlyData.map((m) => m.net),
      incomeSpark:   monthlyData.map((m) => m.inc),
      expenseSpark:  monthlyData.map((m) => m.exp),
      savingsSpark:  monthlyData.map((m) => m.rate),
    };
  }, [state.transactions]);

  const fmt = (n) => "₹" + Math.abs(n).toLocaleString("en-IN");
  const chg = (n) => (n >= 0 ? "+" : "") + n + "%";

  const cards = [
    { id: "balance", label: "Total balance",    value: fmt(stats.balance),      sub: "Across all time",                        badge: chg(stats.incomeChange),  spark: stats.balanceSpark },
    { id: "income",  label: "Monthly income",   value: fmt(stats.income),       sub: "March 2025",                             badge: chg(stats.incomeChange),  spark: stats.incomeSpark  },
    { id: "expense", label: "Monthly expenses", value: fmt(stats.expense),      sub: "March 2025",                             badge: chg(stats.expenseChange), spark: stats.expenseSpark },
    { id: "savings", label: "Savings rate",     value: stats.savingsRate + "%", sub: `Saved ${fmt(stats.savings)} this month`, badge: stats.savingsRate >= 50 ? "On track" : "Below target", spark: stats.savingsSpark },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {cards.map((card) => {
        const t = CARD_THEMES[card.id];
        const badgeBg     = dark ? t.badgeBgDark   : t.badgeBgLight;
        const badgeText   = dark ? t.badgeTextDark : t.badgeTextLight;
        const badgeBorder = dark ? `1px solid ${t.badgeBorderDark}` : "none";

        return (
          <div key={card.id}
            className={`relative rounded-2xl border overflow-hidden transition-all duration-200 hover:shadow-lg cursor-default
              ${dark
                ? "bg-gray-900 border-gray-800 hover:border-gray-700"
                : "bg-white border-gray-400 hover:border-gray-600"}`}>

            <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: t.bar }} />

            <div className="p-4 pt-5">
              {/* HINT TEXT */}
              <p className={`text-xs mb-1.5 tracking-wide ${dark ? "text-gray-500" : "text-gray-600"}`}>
                {card.label}
              </p>

              {/* VALUE (COLORED → unchanged) */}
              <p className="text-[22px] font-semibold leading-tight mb-1" style={{ color: t.value }}>
                {card.value}
              </p>

              {/* HINT TEXT */}
              <p className={`text-xs mb-4 ${dark ? "text-gray-600" : "text-gray-600"}`}>
                {card.sub}
              </p>

              <div className="flex items-end justify-between">
                <span
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ background: badgeBg, color: badgeText, border: badgeBorder }}>
                  {card.badge}
                </span>

                <Sparkline data={card.spark} color={t.bar} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
import { useApp } from "../context/AppContext";
import { categoryColors } from "../data/mockData";
import {
  ShoppingBag, Utensils, Car, Tv, ShoppingCart,
  Zap, Heart, Home, BookOpen, CircleDollarSign,
  ArrowUpRight, ArrowDownRight, MoveRight
} from "lucide-react";

const categoryIcons = {
  Income:        CircleDollarSign,
  Shopping:      ShoppingBag,
  Food:          Utensils,
  Entertainment: Tv,
  Transport:     Car,
  Groceries:     ShoppingCart,
  Utilities:     Zap,
  Health:        Heart,
  Housing:       Home,
  Education:     BookOpen,
};

export default function RecentTransactions() {
  const { state, dispatch } = useApp();
  const dark = state.darkMode;

  const recent = [...state.transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const totalIncome  = recent.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = recent.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  return (
    <div className={`rounded-2xl border overflow-hidden transition-colors
      ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-400"}`}>

      {/* Header */}
      <div className={`flex items-center justify-between px-5 py-4 border-b
        ${dark ? "border-gray-800" : "border-gray-100"}`}>
        <div>
          {/* PRIMARY TEXT */}
          <h3 className={`font-semibold text-[14px] ${dark ? "text-white" : "text-black"}`}>
            Recent Transactions
          </h3>

          {/* HINT TEXT */}
          <p className={`text-xs mt-0.5 ${dark ? "text-gray-500" : "text-gray-600"}`}>
            Last {recent.length} activities
          </p>
        </div>

        {/* Summary pills */}
        <div className="flex items-center gap-2">
          <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold
            ${dark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-700"}`}>
            <ArrowUpRight size={12} strokeWidth={2.2} />
            ₹{(totalIncome / 1000).toFixed(0)}k
          </div>

          <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold
            ${dark ? "bg-rose-500/10 text-rose-400" : "bg-rose-50 text-rose-600"}`}>
            <ArrowDownRight size={12} strokeWidth={2.2} />
            ₹{(totalExpense / 1000).toFixed(0)}k
          </div>

          <button
            onClick={() => dispatch({ type: "SET_TAB", payload: "transactions" })}
            className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg
              transition-colors border
              ${dark
                ? "text-gray-400 border-gray-700 hover:bg-gray-800 hover:text-gray-200"
                : "text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-700"}`}>
            View all
            <MoveRight size={12} />
          </button>
        </div>
      </div>

      {/* Empty state */}
      {recent.length === 0 ? (
        <div className={`flex flex-col items-center justify-center py-14 gap-2
          ${dark ? "text-gray-700" : "text-gray-600"}`}>
          <CircleDollarSign size={32} strokeWidth={1.2} />
          <span className={`text-sm font-medium ${dark ? "text-gray-500" : "text-gray-600"}`}>
            No transactions yet
          </span>
        </div>
      ) : (
        <div className="divide-y divide-transparent">
          {recent.map((t, i) => {
            const Icon = categoryIcons[t.category] || CircleDollarSign;
            const color = categoryColors[t.category] || "#94a3b8";
            const isIncome = t.type === "income";

            return (
              <div
                key={t.id}
                className={`flex items-center gap-3.5 px-5 py-3.5 transition-colors
                  ${dark
                    ? "hover:bg-gray-800/60 border-b border-gray-800/60"
                    : "hover:bg-gray-50/80 border-b border-gray-100"}
                  ${i === recent.length - 1 ? "border-b-0" : ""}`}>

                {/* Icon */}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: color + "18" }}>
                  <Icon size={16} style={{ color }} strokeWidth={1.8} />
                </div>

                {/* Description */}
                <div className="flex-1 min-w-0">
                  {/* PRIMARY TEXT */}
                  <div className={`text-[13px] font-medium truncate
                    ${dark ? "text-gray-200" : "text-black"}`}>
                    {t.description}
                  </div>

                  <div className="flex items-center gap-1.5 mt-0.5">
                    {/* HINT TEXT */}
                    <span className={`text-[11px] ${dark ? "text-gray-600" : "text-gray-600"}`}>
                      {new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>

                    <span className={`text-[11px] ${dark ? "text-gray-700" : "text-gray-600"}`}>·</span>

                    {/* CATEGORY TAG (COLORED) */}
                    <span
                      className="text-[11px] font-medium px-1.5 py-0.5 rounded-md"
                      style={{ background: color + "15", color }}>
                      {t.category}
                    </span>
                  </div>
                </div>

                {/* Amount */}
                <div className="text-right flex-shrink-0">
                  <div className={`text-[13px] font-semibold tabular-nums
                    ${isIncome ? "text-emerald-500" : dark ? "text-gray-200" : "text-black"}`}>
                    {isIncome ? "+" : "−"}₹{t.amount.toLocaleString("en-IN")}
                  </div>

                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    <div className={`w-1 h-1 rounded-full ${isIncome ? "bg-emerald-500" : "bg-rose-400"}`} />

                    {/* HINT TEXT */}
                    <span className={`text-[10px] font-medium capitalize
                      ${isIncome
                        ? "text-emerald-500"
                        : dark ? "text-gray-500" : "text-gray-600"}`}>
                      {t.type}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      {recent.length > 0 && (
        <div className={`px-5 py-3 border-t flex items-center justify-between
          ${dark ? "border-gray-800 bg-gray-900/50" : "border-gray-100 bg-gray-50/50"}`}>
          {/* HINT TEXT */}
          <span className={`text-xs ${dark ? "text-gray-600" : "text-gray-600"}`}>
            Showing latest {recent.length} records
          </span>

          {/* COLORED TEXT */}
          <button
            onClick={() => dispatch({ type: "SET_TAB", payload: "transactions" })}
            className={`text-xs font-medium flex items-center gap-1 transition-colors
              ${dark ? "text-emerald-500 hover:text-emerald-400" : "text-emerald-600 hover:text-emerald-700"}`}>
            See all transactions <MoveRight size={11} />
          </button>
        </div>
      )}
    </div>
  );
}
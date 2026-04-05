import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { categoryColors } from "../data/mockData";
import TransactionModal from "./TransactionModal";
import {
  Search, Download, Plus, Pencil, Trash2,
  ShoppingBag, Utensils, Car, Tv, ShoppingCart,
  Zap, Heart, Home, BookOpen, TrendingUp, CircleDollarSign,
  ArrowUpCircle, ArrowDownCircle
} from "lucide-react";

const CATEGORIES = ["all", "Food", "Shopping", "Transport", "Entertainment", "Groceries", "Utilities", "Health", "Housing", "Education", "Income"];

const categoryIcons = {
  Income:        <CircleDollarSign size={15} />,
  Shopping:      <ShoppingBag size={15} />,
  Food:          <Utensils size={15} />,
  Entertainment: <Tv size={15} />,
  Transport:     <Car size={15} />,
  Groceries:     <ShoppingCart size={15} />,
  Utilities:     <Zap size={15} />,
  Health:        <Heart size={15} />,
  Housing:       <Home size={15} />,
  Education:     <BookOpen size={15} />,
};

const CATEGORIES_LIST = ["all", "Food", "Shopping", "Transport", "Entertainment", "Groceries", "Utilities", "Health", "Housing", "Education", "Income"];

export default function TransactionsPage() {
  const { state, dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const { filters } = state;
  const isAdmin = state.role === "admin";
  const dark = state.darkMode;

  const filtered = useMemo(() => {
    let txs = [...state.transactions];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      txs = txs.filter((t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }
    if (filters.type !== "all") txs = txs.filter((t) => t.type === filters.type);
    if (filters.category !== "all") txs = txs.filter((t) => t.category === filters.category);
    txs.sort((a, b) => {
      switch (filters.sortBy) {
        case "date-desc": return new Date(b.date) - new Date(a.date);
        case "date-asc":  return new Date(a.date) - new Date(b.date);
        case "amount-desc": return b.amount - a.amount;
        case "amount-asc":  return a.amount - b.amount;
        default: return 0;
      }
    });
    return txs;
  }, [state.transactions, filters]);

  const setFilter = (obj) => dispatch({ type: "SET_FILTER", payload: obj });

  const inputClass = `px-3 py-2 rounded-xl border text-sm outline-none transition-colors focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500
    ${dark ? "bg-gray-900 border-gray-700 text-white placeholder-gray-600" : "bg-white border-gray-400 text-gray-900"}`;

  const exportCSV = () => {
    const rows = [["Date", "Description", "Category", "Type", "Amount"]];
    filtered.forEach((t) => rows.push([t.date, t.description, t.category, t.type, t.amount]));
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
        <div>
          <h2 className={`font-bold text-xl ${dark ? "text-white" : "text-gray-900"}`}>Transactions</h2>
          <p className={`text-xs mt-0.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>
            {filtered.length} of {state.transactions.length} records
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-colors
              ${dark ? "border-gray-700 text-gray-400 hover:bg-gray-800" : "border-gray-400 text-black hover:bg-gray-50"}`}>
                <div className="text-green-400  flex gap-1.5">
            <Download size={13} /> <span className="text-black">Export CSV</span>
            </div>
          </button>
          {isAdmin && (
            <button onClick={() => { setEditTx(null); setShowModal(true); }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 transition-all">
              <Plus size={13} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border flex-1 min-w-40 transition-colors focus-within:ring-2 focus-within:ring-emerald-500/30 focus-within:border-emerald-500
          ${dark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-400"}`}>
          <Search size={14} className={dark ? "text-gray-600" : "text-gray-400"} />
          <input
            className={`flex-1 text-sm outline-none bg-transparent ${dark ? "text-white placeholder-gray-900" : "text-gray-900 placeholder-gray-400"}`}
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilter({ search: e.target.value })}
          />
        </div>
        <select className={inputClass} value={filters.type}
          onChange={(e) => setFilter({ type: e.target.value })}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className={`${inputClass} max-w-44`} value={filters.category}
          onChange={(e) => setFilter({ category: e.target.value })}>
          {CATEGORIES_LIST.map((c) => <option key={c} value={c}>{c === "all" ? "All Categories" : c}</option>)}
        </select>
        <select className={inputClass} value={filters.sortBy}
          onChange={(e) => setFilter({ sortBy: e.target.value })}>
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className={`rounded-2xl border p-16 text-center ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"}`}>
          <div className={`flex justify-center mb-3 ${dark ? "text-gray-700" : "text-gray-300"}`}>
            <Search size={36} strokeWidth={1.5} />
          </div>
          <div className={`font-medium text-sm ${dark ? "text-gray-400" : "text-gray-600"}`}>No transactions found</div>
          <div className={`text-xs mt-1 ${dark ? "text-gray-600" : "text-gray-400"}`}>Try adjusting your filters</div>
        </div>
      ) : (
        <div className={`rounded-2xl border overflow-hidden ${dark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-400"}`}>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`text-xs font-semibold uppercase tracking-wider border-b
                  ${dark ? "border-gray-800 text-gray-500 bg-gray-900/80" : "border-gray-300 text-black bg-gray-100/80"}`}>
                  <th className="px-5 py-3.5 text-left">Date</th>
                  <th className="px-5 py-3.5 text-left">Description</th>
                  <th className="px-5 py-3.5 text-left">Category</th>
                  <th className="px-5 py-3.5 text-left">Type</th>
                  <th className="px-5 py-3.5 text-right">Amount</th>
                  {isAdmin && <th className="px-5 py-3.5 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t, i) => (
                  <tr key={t.id}
                    className={`border-b text-sm transition-colors
                      ${dark ? "border-gray-800/60 hover:bg-gray-800/40" : "border-gray-100 hover:bg-gray-50/80"}
                      ${i === filtered.length - 1 ? "border-b-0" : ""}`}>

                    <td className={`px-5 py-3.5 text-xs tabular-nums ${dark ? "text-white" : "text-black"}`}>
                      {new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" })}
                    </td>

                    <td className={`px-5 py-3.5 font-medium ${dark ? "text-gray-200" : "text-gray-800"}`}>
                      {t.description}
                    </td>

                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium"
                        style={{
                          background: (categoryColors[t.category] || "#94a3b8") + "18",
                          color: categoryColors[t.category] || "#94a3b8"
                        }}>
                        {categoryIcons[t.category] || <CircleDollarSign size={15} />}
                        {t.category}
                      </span>
                    </td>

                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full
                        ${t.type === "income"
                          ? dark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-700"
                          : dark ? "bg-rose-500/10 text-rose-400"    : "bg-rose-50 text-rose-600"}`}>
                        {t.type === "income"
                          ? <ArrowUpCircle size={11} />
                          : <ArrowDownCircle size={11} />}
                        {t.type}
                      </span>
                    </td>

                    <td className={`px-5 py-3.5 text-right font-semibold tabular-nums text-sm
                      ${t.type === "income" ? "text-emerald-500" : "text-rose-500"}`}>
                      {t.type === "income" ? "+" : "−"}₹{t.amount.toLocaleString("en-IN")}
                    </td>

                    {isAdmin && (
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => { setEditTx(t); setShowModal(true); }}
                          className={`inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg mr-1.5 transition-colors
                            ${dark ? "text-gray-400 hover:bg-gray-700 hover:text-gray-200" : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"}`}>
                          <Pencil size={12} /> Edit
                        </button>
                        <button
                          onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: t.id })}
                          className={`inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg transition-colors
                            ${dark ? "text-rose-400 hover:bg-rose-500/10" : "text-rose-500 hover:bg-rose-50"}`}>
                          <Trash2 size={12} /> Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className={`md:hidden divide-y ${dark ? "divide-gray-800" : "divide-gray-100"}`}>
            {filtered.map((t) => (
              <div key={t.id} className={`p-4 transition-colors ${dark ? "hover:bg-gray-800/40" : "hover:bg-gray-50"}`}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: (categoryColors[t.category] || "#94a3b8") + "18", color: categoryColors[t.category] || "#94a3b8" }}>
                      {categoryIcons[t.category] || <CircleDollarSign size={16} />}
                    </div>
                    <div>
                      <div className={`text-sm font-medium ${dark ? "text-gray-200" : "text-gray-800"}`}>{t.description}</div>
                      <div className={`text-xs mt-0.5 ${dark ? "text-gray-600" : "text-gray-400"}`}>
                        {new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · {t.category}
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`text-sm font-semibold ${t.type === "income" ? "text-emerald-500" : "text-rose-500"}`}>
                      {t.type === "income" ? "+" : "−"}₹{t.amount.toLocaleString("en-IN")}
                    </div>
                    {isAdmin && (
                      <div className="flex items-center gap-2 mt-1.5 justify-end">
                        <button onClick={() => { setEditTx(t); setShowModal(true); }}
                          className={`flex items-center gap-1 text-xs ${dark ? "text-gray-500" : "text-gray-400"}`}>
                          <Pencil size={11} /> Edit
                        </button>
                        <button onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: t.id })}
                          className="flex items-center gap-1 text-xs text-rose-400">
                          <Trash2 size={11} /> Del
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showModal && (
        <TransactionModal onClose={() => setShowModal(false)} editTx={editTx} />
      )}
    </div>
  );
}
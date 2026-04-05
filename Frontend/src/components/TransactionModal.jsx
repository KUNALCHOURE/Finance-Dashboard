import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

const CATEGORIES = ["Food", "Shopping", "Transport", "Entertainment", "Groceries", "Utilities", "Health", "Housing", "Education", "Income", "Other"];

export default function TransactionModal({ onClose, editTx }) {
  const { state, dispatch } = useApp();

  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (editTx) setForm({ ...editTx, amount: String(editTx.amount) });
  }, [editTx]);

  const handleSubmit = () => {
    if (!form.description.trim()) return setError("Description is required");
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      return setError("Enter a valid amount");

    setError("");

    const tx = {
      ...form,
      amount: Number(form.amount),
      id: editTx ? editTx.id : Date.now(),
    };

    dispatch({ type: editTx ? "EDIT_TRANSACTION" : "ADD_TRANSACTION", payload: tx });
    onClose();
  };

  const inputClass = `w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-colors focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500
    ${state.darkMode
      ? "bg-gray-800 border-gray-700 text-white placeholder-gray-600"
      : "bg-gray-50 border-gray-200 text-black placeholder-gray-600"}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}>

      <div className={`w-full max-w-md rounded-2xl p-6 shadow-2xl
        ${state.darkMode ? "bg-gray-900 border border-gray-800" : "bg-white"}`}>

        <div className="flex items-center justify-between mb-5">
          {/* PRIMARY TEXT */}
          <h2 className={`font-bold text-lg ${state.darkMode ? "text-white" : "text-black"}`}>
            {editTx ? "Edit Transaction" : "Add Transaction"}
          </h2>

          <button
            onClick={onClose}
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg
              ${state.darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-600"}`}>
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {/* Type toggle */}
          <div className={`flex rounded-xl p-1 ${state.darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
            {["expense", "income"].map((t) => (
              <button
                key={t}
                onClick={() => setForm({ ...form, type: t })}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all
                  ${form.type === t
                    ? t === "income"
                      ? "bg-emerald-500 text-white shadow-sm"
                      : "bg-rose-500 text-white shadow-sm"
                    : state.darkMode
                      ? "text-gray-500"
                      : "text-gray-600"}`}>
                {t === "income" ? "📈" : "📉"} {t}
              </button>
            ))}
          </div>

          <div>
            {/* SECONDARY TEXT */}
            <label className={`text-xs font-medium block mb-1 ${state.darkMode ? "text-gray-400" : "text-gray-700"}`}>
              Description
            </label>

            <input
              className={inputClass}
              placeholder="e.g. Salary, Swiggy order..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`text-xs font-medium block mb-1 ${state.darkMode ? "text-gray-400" : "text-gray-700"}`}>
                Amount (₹)
              </label>

              <input
                className={inputClass}
                type="number"
                placeholder="0"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
            </div>

            <div>
              <label className={`text-xs font-medium block mb-1 ${state.darkMode ? "text-gray-400" : "text-gray-700"}`}>
                Date
              </label>

              <input
                className={inputClass}
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className={`text-xs font-medium block mb-1 ${state.darkMode ? "text-gray-400" : "text-gray-700"}`}>
              Category
            </label>

            <select
              className={inputClass}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* ERROR (COLORED → unchanged) */}
          {error && <p className="text-xs text-rose-500">{error}</p>}

          <button
            onClick={handleSubmit}
            className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 transition-all shadow-sm">
            {editTx ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
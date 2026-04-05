import React from "react";
import SummaryCard from "../component/SummaryCard";

export default function Dashboard(){
  const transactions = [
  {
    id: 1,
    date: "2026-04-01",
    amount: 500,
    category: "Food",
    type: "expense",
  },
  {
    id: 2,
    date: "2026-04-02",
    amount: 2000,
    category: "Salary",
    type: "income",
  },
  {
    id: 3,
    date: "2026-04-03",
    amount: 800,
    category: "Shopping",
    type: "expense",
  },
];

  const income = 5000;
  const expenses = 2000;
  const balance = income - expenses;

    return(
           <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Finance Dashboard</h1>

      {/* Sections */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard title="Balance" amount={balance} />
        <SummaryCard title="Income" amount={income} />
        <SummaryCard title="Expenses" amount={expenses} />
      </div>
    </div>
    )
}
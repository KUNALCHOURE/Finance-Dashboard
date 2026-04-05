import SummaryCards from "./SummaryCards";
import BalanceTrend from "./BalanceTrend";
import SpendingBreakdown from "./SpendingBreakdown";
import RecentTransactions from "./RecentTransactions";
import { useApp } from "../context/AppContext";

export default function DashboardPage() {
  const { state } = useApp();

  return (
    <div className="space-y-5">
      <div>
        {/* PRIMARY TEXT */}
        <h2 className={`font-bold text-xl ${state.darkMode ? "text-white" : "text-black"}`}>
          Overview
        </h2>

        {/* HINT TEXT */}
        <p className={`text-xs mt-0.5 ${state.darkMode ? "text-gray-500" : "text-gray-600"}`}>
          Your financial snapshot · March 2025
        </p>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <BalanceTrend />
        <SpendingBreakdown />
      </div>

      <RecentTransactions />
    </div>
  );
}
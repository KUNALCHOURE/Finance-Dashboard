import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import DashboardPage from "./components/DashboardPage";
import TransactionsPage from "./components/TransactionsPage";
import InsightsPage from "./components/InsightsPage";

function AppContent() {
  const { state } = useApp();

  return (
    <div className={`min-h-screen transition-colors duration-300
      ${state.darkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"}`}>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12">
        {state.activeTab === "dashboard" && <DashboardPage />}
        {state.activeTab === "transactions" && <TransactionsPage />}
        {state.activeTab === "insights" && <InsightsPage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

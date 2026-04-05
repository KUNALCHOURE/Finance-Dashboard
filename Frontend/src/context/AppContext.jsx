import { createContext, useContext, useReducer, useEffect } from "react";
import { mockTransactions } from "../data/mockData";

const AppContext = createContext();

// ✅ Load initial transactions here directly — not inside useEffect
const savedTransactions = localStorage.getItem("finance_transactions");
const initialTransactions = savedTransactions
  ? JSON.parse(savedTransactions)
  : mockTransactions;

const initialState = {
  transactions: initialTransactions, // ✅ mockData loads immediately
  role: "viewer",
  darkMode: false,
  filters: {
    search: "",
    type: "all",
    category: "all",
    sortBy: "date-desc",
  },
  activeTab: "dashboard",
};

function appReducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "TOGGLE_DARK_MODE":
      return { ...state, darkMode: !state.darkMode };
    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "SET_TAB":
      return { ...state, activeTab: action.payload };
    case "ADD_TRANSACTION":
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // ✅ Only save when transactions actually change after first load
  useEffect(() => {
    if (state.transactions.length > 0) {
      localStorage.setItem("finance_transactions", JSON.stringify(state.transactions));
    }
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem("finance_dark", state.darkMode);
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
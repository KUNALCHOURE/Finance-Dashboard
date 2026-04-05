import { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb,
  Sun, Moon, User, ShieldCheck, TrendingUp, ChevronDown
} from "lucide-react";
import logo from "../assets/logo.png";
import logodark from "../assets/logodark.png";
const tabs = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

export default function Navbar() {
  const { state, dispatch } = useApp();
  const dark = state.darkMode;
  const isAdmin = state.role === "admin";

  const [open, setOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300
        ${dark
          ? "bg-gray-950/95 border-gray-800"
          : "bg-white/95 border-gray-300 shadow-sm"}`}
      style={{ backdropFilter: "blur(12px)" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-[60px]">

          {/* Logo
          <div className="flex items-center gap-2.5 select-none">
            <div className="w-8 h-8 rounded-[9px] bg-emerald-500 flex items-center justify-center shadow-sm">
              <TrendingUp size={15} color="#fff" strokeWidth={2.2} />
            </div>
            <div className="flex items-baseline gap-[3px]">
              <span className={`text-[15px] font-semibold ${dark ? "text-white" : "text-black"}`}>
                FinTrack
              </span>
              <span className="w-[5px] h-[5px] rounded-full bg-emerald-500 mb-[2px]" />
            </div>
          </div> */}

<div className="flex items-center gap-2 select-none">
  <img
  src={dark ? logodark : logo}
  alt="FinTrack Logo"
  className="h-15 md:h-15 w-auto object-contain"
  style={{
    mixBlendMode: dark ? "screen" : "normal",
    filter: dark ? "brightness(1.1)" : "none"
  }}
/>
</div>
          {/* Desktop Tabs */}
          <div className={`hidden md:flex items-center gap-1 p-1 rounded-xl border
            ${dark
              ? "bg-gray-900 border-gray-800"
              : "bg-gray-100 border-gray-300"}`}>
            {tabs.map(({ id, label, icon: Icon }) => {
              const active = state.activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => dispatch({ type: "SET_TAB", payload: id })}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all
                    ${active
                      ? "bg-emerald-500 text-white shadow-sm"
                      : dark
                        ? "text-gray-400 hover:text-white hover:bg-gray-800"
                        : "text-gray-700 hover:text-black hover:bg-white hover:shadow-sm"}`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">

            {/* Custom Role Dropdown */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setOpen(!open)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all
                  ${dark
                    ? "bg-gray-900 border-gray-700 text-gray-200 hover:border-gray-600"
                    : "bg-white border-gray-300 text-black hover:border-gray-400 shadow-sm"}`}
              >
                {isAdmin
                  ? <ShieldCheck size={14} className="text-emerald-500" />
                  : <User size={14} className="text-gray-500" />
                }
                {isAdmin ? "Admin" : "Viewer"}
                <ChevronDown size={14} />
              </button>

              {open && (
                <div className={`absolute right-0 mt-2 w-32 rounded-xl border shadow-lg z-50
                  ${dark
                    ? "bg-gray-900 border-gray-700"
                    : "bg-white border-gray-300"}`}
                >
                  {["viewer", "admin"].map((role) => (
                    <div
                      key={role}
                      onClick={() => {
                        dispatch({ type: "SET_ROLE", payload: role });
                        setOpen(false);
                      }}
                      className={`px-3 py-2 text-sm cursor-pointer transition-colors
                        ${dark
                          ? "hover:bg-gray-800 text-gray-300"
                          : "hover:bg-gray-100 text-black"}`}
                    >
                      {role === "admin" ? "Admin" : "Viewer"}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => dispatch({ type: "TOGGLE_DARK_MODE" })}
              className={`relative w-[60px] h-[30px] rounded-full border flex items-center transition-all
                ${dark
                  ? "bg-gray-800 border-gray-700"
                  : "bg-gray-100 border-gray-300"}`}
            >
              <Sun size={11} className={`absolute left-[8px] ${dark ? "opacity-30 text-gray-500" : "text-amber-500"}`} />
              <Moon size={11} className={`absolute right-[8px] ${dark ? "text-indigo-400" : "opacity-30 text-gray-500"}`} />

              <div className={`absolute w-[22px] h-[22px] rounded-full flex items-center justify-center transition-all
                ${dark
                  ? "translate-x-[32px] bg-indigo-500"
                  : "translate-x-[3px] bg-white border border-gray-300"}`}
              >
                {dark
                  ? <Moon size={11} color="#fff" />
                  : <Sun size={11} className="text-amber-500" />
                }
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Tabs */}
        <div className="flex md:hidden gap-1 pb-2">
          {tabs.map(({ id, label, icon: Icon }) => {
            const active = state.activeTab === id;
            return (
              <button
                key={id}
                onClick={() => dispatch({ type: "SET_TAB", payload: id })}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium
                  ${active
                    ? "bg-emerald-500 text-white"
                    : dark
                      ? "text-gray-500 hover:text-gray-300"
                      : "text-gray-600 hover:text-black"}`}
              >
                <Icon size={13} />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
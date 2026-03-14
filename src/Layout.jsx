import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
// import logo from "assets/logo/agriflow-logo.png";
import {
  LayoutDashboard, Map, BarChart3, Link2, Bell, Tractor,
  Users, FileBarChart2, Truck, ClipboardList, Menu, X, Sprout, Search, LogOut, Shield, Moon, Sun,
} from "lucide-react";


import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "./components/agriflow/AuthContext";
import LoginPage from "./components/agriflow/LoginPage";
import { AuthProvider } from "./components/agriflow/AuthContext";
import { SupplyRequestProvider } from "./components/agriflow/SupplyRequestContext";
import { alerts } from "./components/agriflow/mockData";
import { useSupplyRequests } from "./components/agriflow/SupplyRequestContext";

const roleColors = {
  admin:      { bg: "bg-violet-100",  text: "text-violet-700",  dot: "bg-violet-400"  },
  approver:   { bg: "bg-blue-100",    text: "text-blue-700",    dot: "bg-blue-400"    },
  data_entry: { bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-400" },
  monitor:    { bg: "bg-amber-100",   text: "text-amber-700",   dot: "bg-amber-400"   },
};

const roleLabels = {
  admin:      "Administrator",
  approver:   "Approver",
  data_entry: "Data Entry",
  monitor:    "Monitor",
};

function buildNavItems(user) {
  if (!user) return [];
  const { permissions: p } = user;
  return [
    { label: "Dashboard",       page: "Dashboard",       icon: LayoutDashboard, always: true },
    { label: "Live Map",        page: "MapView",         icon: Map,             always: true },
    { label: "Priority Scoring",page: "PriorityScoring", icon: BarChart3,       always: true },
    { label: "Surplus Matcher", page: "SurplusMatcher",  icon: Link2,           show: p.canApprove || p.canView },
    { label: "Supply Requests",page: "SupplyRequests",  icon: ClipboardList,   always: true },
    { label: "Alerts",          page: "Alerts",          icon: Bell,            always: true },
    { label: "Farmer Registry", page: "FarmerRegistry",  icon: Tractor,         always: true },
    { label: "Transportation",  page: "Transportation",  icon: Truck,           always: true },
    { label: "Reports",         page: "Reports",         icon: FileBarChart2,   always: true },
    { label: "User Management", page: "UserManagement",  icon: Users,           show: p.canManageUsers },
  ].filter(n => n.always || n.show);
}

function AppShell({ children, currentPageName }) {
  const { user, logout } = useAuth();
  const { requests } = useSupplyRequests();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("agriflow_theme") === "dark");
  const unreadAlerts = alerts.filter(a => !a.acknowledged).length;
  const pendingRequests = (requests || []).filter(r => r.status === "pending").length;

  useEffect(() => {
    localStorage.setItem("agriflow_theme", dark ? "dark" : "light");
  }, [dark]);

  if (!user) return <LoginPage />;

  const navItems = buildNavItems(user);
  const rc = roleColors[user.role];

  return (
    <div className={`min-h-screen af-main flex ${dark ? "agriflow-dark" : "bg-[#f6f9f7]"}`}>
      <style>{`body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }`}</style>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`af-sidebar fixed lg:sticky top-0 left-0 z-50 h-screen w-[232px] bg-white border-r border-slate-100 flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        {/* Logo */}
        <div className="af-logo-border px-4 h-[60px] flex items-center gap-2.5 border-b border-slate-100 shrink-0">
          <div className="w-24 h-11 rounded-xl bg-white flex items-center justify-center shadow-lg shadow-emerald-500/20 shrink-0">
            <img 
              src="assets/logo/logo1.png"
              alt="AgriFlow Logo"
              className="w-30 h-30 object-contain"
            />
          </div>
          {/* <div className="min-w-0">
            <span className="af-brand font-extrabold text-slate-900 text-base tracking-tight block">AgriFlow</span>
            <p className="af-subbrand text-[9px] text-slate-400 tracking-widest uppercase">Cebu Pilot</p>
          </div> */}
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden p-1 rounded-lg hover:bg-slate-100">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2.5 py-3 space-y-0.5 overflow-y-auto scrollbar-hide">
          <p className="af-nav-section text-[9px] font-bold text-slate-300 uppercase tracking-widest px-2 pt-1 pb-2">Navigation</p>
          {navItems.map(item => {
            const isActive = currentPageName === item.page;
            const showBadge = (item.page === "Alerts" && unreadAlerts > 0) || (item.page === "SupplyRequests" && pendingRequests > 0 && user.permissions.canApprove);
            const badgeCount = item.page === "Alerts" ? unreadAlerts : pendingRequests;
            return (
              <Link key={item.page} to={createPageUrl(item.page)} onClick={() => setSidebarOpen(false)}
                className={`af-nav-item flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-150 ${
                  isActive ? "af-nav-active bg-emerald-50 text-emerald-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }`}>
                <item.icon className={`w-4 h-4 shrink-0 ${isActive ? "text-emerald-600" : ""}`} />
                <span className="flex-1 truncate">{item.label}</span>
                {showBadge && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">{badgeCount}</span>
                )}
                {isActive && <div className="af-nav-dot w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />}
              </Link>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="af-user-panel px-3 py-3 border-t border-slate-100 shrink-0">
          <div className="af-user-hover flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="af-username text-xs font-bold text-slate-900 truncate">{user.name}</p>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${rc.bg} ${rc.text}`}>{roleLabels[user.role]}</span>
            </div>
            <button onClick={logout} className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-500 text-slate-300 transition-colors">
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="mt-2 px-1">
            <p className="af-perm-label text-[9px] font-bold text-slate-300 uppercase tracking-widest mb-1.5">Access Level</p>
            <div className="flex flex-wrap gap-1">
              {[
                { key: "canView", label: "View" }, { key: "canApprove", label: "Approve" },
                { key: "canAddData", label: "Edit" }, { key: "canManageUsers", label: "Admin" },
              ].map(({ key, label }) => (
                <span key={key} className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                  user.permissions[key] ? "af-perm-active bg-emerald-100 text-emerald-700" : "af-perm-inactive bg-slate-100 text-slate-300 line-through"
                }`}>{label}</span>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="af-header sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 h-[60px] flex items-center px-4 lg:px-5 gap-3 shrink-0">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors">
            <Menu className="w-5 h-5 text-slate-600" />
          </button>

          {/* Breadcrumb / Page Title */}
          <div className="hidden sm:flex items-center gap-1.5 text-sm">
            <Sprout className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-slate-700">
              {navItems.find(n => n.page === currentPageName)?.label || currentPageName}
            </span>
          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-xs ml-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-300" />
              <input
                type="text"
                placeholder="Search barangay, crop, farmer..."
                className="af-search-input w-full h-8 pl-8 pr-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-300"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Live Indicator */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </div>

            {/* Alerts Bell */}
            <Link to={createPageUrl("Alerts")} className="relative p-2 rounded-xl hover:bg-slate-50 transition-colors">
              <Bell className="w-4.5 h-4.5 text-slate-400 w-[18px] h-[18px]" />
              {unreadAlerts > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
              )}
            </Link>

            {/* Dark Mode Toggle */}
            <button onClick={() => setDark(d => !d)}
              className={`p-2 rounded-xl transition-all duration-200 ${dark ? "bg-slate-800 text-yellow-400 hover:bg-slate-700" : "hover:bg-slate-100 text-slate-400 hover:text-slate-600"}`}
              title={dark ? "Switch to Light" : "Switch to Dark"}>
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Role Badge */}
            <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${rc.bg} ${rc.text}`}>
              <Shield className="w-3 h-3" />
              {roleLabels[user.role]}
            </div>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 p-4 lg:p-5 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <AuthProvider>
      <SupplyRequestProvider>
        <AppShell currentPageName={currentPageName}>
          {children}
        </AppShell>
      </SupplyRequestProvider>
    </AuthProvider>
  );
}
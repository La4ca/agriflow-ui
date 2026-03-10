import React, { useState } from "react";
import { alerts } from "../components/agriflow/mockData";
import { AlertTriangle, Bell, CheckCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "../components/agriflow/AuthContext";

const urgencyStyle = {
  critical: { bg: "bg-red-50",    border: "border-red-200",    text: "text-red-700",    dot: "bg-red-500",    badge: "bg-red-100 text-red-700" },
  high:     { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", dot: "bg-orange-500", badge: "bg-orange-100 text-orange-700" },
  moderate: { bg: "bg-amber-50",  border: "border-amber-200",  text: "text-amber-700",  dot: "bg-amber-500",  badge: "bg-amber-100 text-amber-700" },
  low:      { bg: "bg-slate-50",  border: "border-slate-200",  text: "text-slate-600",  dot: "bg-slate-400",  badge: "bg-slate-100 text-slate-600" },
};

export default function Alerts() {
  const { user } = useAuth();
  const [alertList, setAlertList] = useState(alerts);
  const [filter, setFilter] = useState("all");

  const acknowledge = (id) => {
    setAlertList(prev => prev.map(a => a.id === id ? { ...a, acknowledged: true } : a));
  };

  const dismiss = (id) => {
    setAlertList(prev => prev.filter(a => a.id !== id));
  };

  const filtered = filter === "all"
    ? alertList
    : filter === "unread"
    ? alertList.filter(a => !a.acknowledged)
    : alertList.filter(a => a.type === filter);

  const unreadCount = alertList.filter(a => !a.acknowledged).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-5 h-5" /> Alerts & Notifications
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{unreadCount}</span>
            )}
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">Real-time shortage and logistics alerts for Cebu</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {["all", "unread", "critical", "high", "moderate", "low"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all capitalize ${
              filter === f ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            {f === "unread" ? `Unread (${unreadCount})` : f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((alert, i) => {
            const s = urgencyStyle[alert.type];
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`rounded-2xl border p-4 ${s.bg} ${s.border} ${alert.acknowledged ? "opacity-60" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${s.dot} ${!alert.acknowledged ? "animate-pulse" : ""}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${s.badge}`}>
                        {alert.type}
                      </span>
                      <span className="text-xs text-slate-400">{alert.time}</span>
                      <span className="text-xs text-slate-500 bg-white/60 px-2 py-0.5 rounded-full">{alert.region}</span>
                      {alert.acknowledged && (
                        <span className="text-xs text-emerald-600 flex items-center gap-1"><CheckCircle className="w-3 h-3" />Acknowledged</span>
                      )}
                    </div>
                    <h4 className={`text-sm font-bold ${s.text} mb-0.5`}>{alert.title}</h4>
                    <p className="text-sm text-slate-600">{alert.message}</p>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    {!alert.acknowledged && user?.permissions?.canApprove && (
                      <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => acknowledge(alert.id)}>
                        <CheckCircle className="w-3.5 h-3.5 mr-1" />Ack
                      </Button>
                    )}
                    <button onClick={() => dismiss(alert.id)} className="p-1.5 rounded-lg hover:bg-white/60 transition-colors">
                      <X className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No alerts found</p>
          </div>
        )}
      </div>
    </div>
  );
}
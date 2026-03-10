import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

export default function KpiCard({ label, value, unit, change, icon: Icon, index = 0 }) {
  const isPositive = change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="relative group"
    >
      <div className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 hover:-translate-y-0.5">
        <div className="flex items-start justify-between mb-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-600 group-hover:from-emerald-100 group-hover:to-teal-100 transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-600"
          }`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {isPositive ? "+" : ""}{change}%
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-bold text-slate-900 tracking-tight">
            {typeof value === "number" ? value.toLocaleString() : value}
            <span className="text-sm font-medium text-slate-400 ml-1.5">{unit}</span>
          </p>
          <p className="text-sm text-slate-500 font-medium">{label}</p>
        </div>
      </div>
    </motion.div>
  );
}
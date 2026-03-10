import React from "react";
import { Link2, AlertTriangle, Truck, RefreshCw, Plus } from "lucide-react";
import { recentActivity } from "./mockData";
import { motion } from "framer-motion";

const iconMap = {
  link: Link2,
  alert: AlertTriangle,
  truck: Truck,
  refresh: RefreshCw,
  plus: Plus,
};

const typeColors = {
  match: "bg-emerald-50 text-emerald-600",
  alert: "bg-amber-50 text-amber-600",
  delivery: "bg-blue-50 text-blue-600",
  update: "bg-violet-50 text-violet-600",
};

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-slate-900">Recent Activity</h3>
        <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">
          Live
        </span>
      </div>
      <div className="space-y-1">
        {recentActivity.map((item, i) => {
          const Icon = iconMap[item.icon] || RefreshCw;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-default"
            >
              <div className={`p-2 rounded-lg shrink-0 ${typeColors[item.type]}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700 leading-snug">{item.message}</p>
                <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { weeklyTrends } from "./mockData";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-100 p-3 min-w-[160px]">
      <p className="text-xs font-semibold text-slate-500 mb-2">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-slate-600 capitalize">{entry.name}</span>
          </div>
          <span className="font-semibold text-slate-900">{entry.value.toLocaleString()} kg</span>
        </div>
      ))}
    </div>
  );
};

export default function WeeklyChart() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-bold text-slate-900">Weekly Flow</h3>
          <p className="text-xs text-slate-400 mt-0.5">Surplus vs Demand vs Matched</p>
        </div>
        <div className="flex gap-3 text-xs">
          {[
            { label: "Surplus", color: "#16a34a" },
            { label: "Demand", color: "#2563eb" },
            { label: "Matched", color: "#d97706" },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
              <span className="text-slate-500">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={weeklyTrends}>
          <defs>
            <linearGradient id="gradSurplus" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16a34a" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradDemand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradMatched" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d97706" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} width={40} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="surplus" stroke="#16a34a" strokeWidth={2} fill="url(#gradSurplus)" />
          <Area type="monotone" dataKey="demand" stroke="#2563eb" strokeWidth={2} fill="url(#gradDemand)" />
          <Area type="monotone" dataKey="matched" stroke="#d97706" strokeWidth={2} fill="url(#gradMatched)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
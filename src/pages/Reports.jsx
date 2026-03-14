import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { weeklyTrends, priorityRegions, categoryDistribution } from "../components/agriflow/mockData";
import { FileText, Download, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const monthlyData = [
  { month: "Oct", delivered: 18200, waste: 1200, regions: 12 },
  { month: "Nov", delivered: 21400, waste: 980,  regions: 14 },
  { month: "Dec", delivered: 19800, waste: 1100, regions: 13 },
  { month: "Jan", delivered: 23600, waste: 850,  regions: 15 },
  { month: "Feb", delivered: 25100, waste: 720,  regions: 15 },
  { month: "Mar", delivered: 27400, waste: 640,  regions: 15 },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Reports & Analytics</h2>
          <p className="text-sm text-slate-400 mt-0.5">Performance insights for Cebu Province food distribution</p>
        </div>
        <Button variant="outline" className="gap-2 rounded-xl text-sm">
          <Download className="w-4 h-4" />Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Delivered (MTD)", value: "27,400 kg", change: "+9.2%", color: "text-emerald-600" },
          { label: "Food Waste Reduced", value: "640 kg",     change: "-11.1%", color: "text-blue-600" },
          { label: "Regions Served",       value: "15",        change: "Same",   color: "text-violet-600" },
          { label: "Avg Match Accuracy",   value: "91.7%",     change: "+2.3%",  color: "text-amber-600" },
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-100 p-4">
            <p className="text-xs text-slate-400 font-medium mb-1">{item.label}</p>
            <p className="text-xl font-bold text-slate-900">{item.value}</p>
            <p className={`text-xs font-semibold mt-1 ${item.color}`}>{item.change} vs last month</p>
          </div>
        ))}
      </div>

      {/* Monthly Delivery Chart */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5">
        <h3 className="text-base font-bold text-slate-900 mb-1">Monthly Delivery Volume</h3>
        <p className="text-xs text-slate-400 mb-5">Total food delivered vs waste (kg) → Cebu Province</p>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={monthlyData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#94a3b8" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} width={45} />
            <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
            <Bar dataKey="delivered" fill="#16a34a" radius={[6, 6, 0, 0]} name="Delivered (kg)" />
            <Bar dataKey="waste" fill="#f97316" radius={[6, 6, 0, 0]} name="Waste (kg)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Two-col charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <h3 className="text-base font-bold text-slate-900 mb-1">Weekly Surplus vs Demand</h3>
          <p className="text-xs text-slate-400 mb-4">This week's flow (kg)</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} width={40} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }} />
              <Line type="monotone" dataKey="surplus" stroke="#16a34a" strokeWidth={2.5} dot={false} name="Surplus" />
              <Line type="monotone" dataKey="demand" stroke="#2563eb" strokeWidth={2.5} dot={false} name="Demand" />
              <Line type="monotone" dataKey="matched" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="5 3" name="Matched" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <h3 className="text-base font-bold text-slate-900 mb-4">Top 5 Urgent Regions</h3>
          <div className="space-y-3">
            {priorityRegions.slice(0, 5).map((r, i) => {
              const color = r.urgency === "critical" ? "#ef4444" : r.urgency === "high" ? "#f97316" : "#f59e0b";
              return (
                <div key={r.id} className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 w-4">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-semibold text-slate-700">{r.region}</span>
                      <span className="text-xs font-bold" style={{ color }}>{r.score}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${r.score}%`, background: color }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
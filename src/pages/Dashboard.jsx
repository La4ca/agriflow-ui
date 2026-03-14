import React from "react";
import { kpiMetrics } from "../components/agriflow/mockData";
import KpiCard from "../components/agriflow/KpiCard";
import WeeklyChart from "../components/agriflow/WeeklyChart";
import CategoryChart from "../components/agriflow/CategoryChart";
import ActivityFeed from "../components/agriflow/ActivityFeed";

import { Wheat, AlertTriangle, Droplets, Link2, Tractor, Truck } from "lucide-react";

const kpiIcons = [Wheat, AlertTriangle, Droplets, Link2, Tractor, Truck];
const kpiKeys = ["totalSurplus", "criticalZones", "waterIndex", "matchRate", "farmsActive", "deliveries"];

export default function Dashboard() {
  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900">Overview</h2>
        <p className="text-sm text-slate-400 mt-0.5">AgriFlow → Cebu Province food distribution intelligence</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpiKeys.map((key, i) => {
          const m = kpiMetrics[key];
          return (
            <KpiCard
              key={key}
              label={m.label}
              value={m.value}
              unit={m.unit}
              change={m.change}
              icon={kpiIcons[i]}
              index={i}
            />
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <WeeklyChart />
        </div>
        <CategoryChart />
      </div>

      {/* Activity Feed */}
      <ActivityFeed />
    </div>
  );
}
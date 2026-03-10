import React from "react";
import LiveMap from "../components/agriflow/LiveMap";

export default function MapView() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Live Map</h2>
        <p className="text-sm text-slate-400 mt-0.5">Track surplus sources and demand zones across India</p>
      </div>
      <LiveMap />
    </div>
  );
}
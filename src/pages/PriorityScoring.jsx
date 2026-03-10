import React from "react";
import PriorityTable from "../components/agriflow/PriorityTable";

export default function PriorityScoring() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Food Priority Scoring</h2>
        <p className="text-sm text-slate-400 mt-0.5">
          Municipality-level food security analysis across Cebu Province — ranked by urgency
        </p>
      </div>
      <PriorityTable />
    </div>
  );
}
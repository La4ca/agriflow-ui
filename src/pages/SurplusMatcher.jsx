import React, { useState } from "react";
import { surplusMatches } from "../components/agriflow/mockData";
import SurplusMatchCard from "../components/agriflow/SurplusMatchCard";
import { toast } from "sonner";

export default function SurplusMatcher() {
  const [matches, setMatches] = useState(surplusMatches);
  const [filter, setFilter] = useState("all");

  const handleApprove = (id) => {
    setMatches(prev =>
      prev.map(m => m.id === id ? { ...m, status: "matched", eta: "Calculating..." } : m)
    );
    toast.success("Match approved! Logistics routing initiated.");
  };

  const filtered = filter === "all" ? matches : matches.filter(m => m.status === filter);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Surplus Matcher</h2>
        <p className="text-sm text-slate-400 mt-0.5">AI-powered matching of surplus produce to demand zones</p>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {["all", "pending", "matched", "in_transit"].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filter === s
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            {s === "all" ? "All" : s === "in_transit" ? "In Transit" : s.charAt(0).toUpperCase() + s.slice(1)}
            <span className="ml-1.5 opacity-60">
              ({s === "all" ? matches.length : matches.filter(m => m.status === s).length})
            </span>
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((match, i) => (
          <SurplusMatchCard
            key={match.id}
            match={match}
            index={i}
            onApprove={handleApprove}
          />
        ))}
      </div>
    </div>
  );
}
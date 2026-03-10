import React, { useState } from "react";
import { priorityRegions } from "./mockData";
import { ChevronDown, ChevronUp, MapPin, Users, Clock, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const urgencyConfig = {
  critical: { bg: "bg-red-50",    text: "text-red-700",    dot: "bg-red-500",    bar: "bg-red-500",    border: "border-red-200"    },
  high:     { bg: "bg-orange-50", text: "text-orange-700", dot: "bg-orange-500", bar: "bg-orange-500", border: "border-orange-200" },
  moderate: { bg: "bg-amber-50",  text: "text-amber-700",  dot: "bg-amber-500",  bar: "bg-amber-500",  border: "border-amber-200"  },
  low:      { bg: "bg-emerald-50",text: "text-emerald-700",dot: "bg-emerald-500",bar: "bg-emerald-500",border: "border-emerald-200"},
};

function ScoreBar({ score, urgency }) {
  const c = urgencyConfig[urgency];
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`h-full rounded-full ${c.bar}`}
        />
      </div>
      <span className="text-sm font-bold text-slate-900 w-7 text-right">{score}</span>
    </div>
  );
}

export default function PriorityTable() {
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [filterUrgency, setFilterUrgency] = useState("all");

  const filtered = priorityRegions
    .filter(r => filterUrgency === "all" || r.urgency === filterUrgency)
    .sort((a, b) => sortAsc ? a.score - b.score : b.score - a.score);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        {[
          { key: "all",      label: "All Regions" },
          { key: "critical", label: "Critical"    },
          { key: "high",     label: "High"        },
          { key: "moderate", label: "Moderate"    },
          { key: "low",      label: "Low"         },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilterUrgency(key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filterUrgency === key
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            {label}
            <span className="ml-1.5 opacity-50">
              ({key === "all" ? priorityRegions.length : priorityRegions.filter(r => r.urgency === key).length})
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3.5">Municipality</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3.5 hidden sm:table-cell">Area</th>
                <th
                  className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3.5 cursor-pointer select-none hover:text-slate-600 transition-colors"
                  onClick={() => setSortAsc(!sortAsc)}
                >
                  <span className="flex items-center gap-1">
                    Priority Score
                    {sortAsc ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </span>
                </th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3.5 hidden md:table-cell">Urgency</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3.5 hidden lg:table-cell">Shortage</th>
                <th className="text-right text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((region, i) => {
                const uc = urgencyConfig[region.urgency];
                return (
                  <motion.tr
                    key={region.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-slate-900 text-sm">{region.region}</span>
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <span className="text-sm text-slate-500">{region.area}</span>
                    </td>
                    <td className="px-5 py-3.5 w-44">
                      <ScoreBar score={region.score} urgency={region.urgency} />
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${uc.bg} ${uc.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${uc.dot}`} />
                        {region.urgency.charAt(0).toUpperCase() + region.urgency.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-slate-500">{region.shortage}</span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-xs text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 font-semibold"
                        onClick={() => setSelectedRegion(region)}
                      >
                        Details
                      </Button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedRegion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedRegion(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${urgencyConfig[selectedRegion.urgency].bg} ${urgencyConfig[selectedRegion.urgency].text}`}>
                      {selectedRegion.urgency}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{selectedRegion.region}</h3>
                  <p className="text-sm text-slate-400">{selectedRegion.area}, Cebu Province</p>
                </div>
                <button onClick={() => setSelectedRegion(null)} className="p-1.5 rounded-lg hover:bg-slate-100">
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { label: "Priority Score", value: selectedRegion.score, icon: MapPin },
                  { label: "Population",     value: selectedRegion.population, icon: Users },
                  { label: "Shortage Items", value: selectedRegion.shortage, icon: null },
                  { label: "Last Updated",   value: selectedRegion.lastUpdated, icon: Clock },
                ].map(item => (
                  <div key={item.label} className="bg-slate-50 rounded-xl p-3">
                    <p className="text-xs text-slate-400 mb-1">{item.label}</p>
                    <p className="text-sm font-bold text-slate-900">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm" onClick={() => setSelectedRegion(null)}>
                  Assign Resources
                </Button>
                <Button variant="outline" className="rounded-xl text-sm" onClick={() => setSelectedRegion(null)}>
                  View on Map
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
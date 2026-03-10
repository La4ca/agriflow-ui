import React from "react";
import { ArrowRight, Truck, CheckCircle, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const statusConfig = {
  matched: { label: "Matched", icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50" },
  in_transit: { label: "In Transit", icon: Truck, color: "text-blue-600", bg: "bg-blue-50" },
  pending: { label: "Pending", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
};

export default function SurplusMatchCard({ match, index, onApprove }) {
  const sc = statusConfig[match.status];
  const StatusIcon = sc.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${sc.bg} ${sc.color}`}>
          <StatusIcon className="w-3 h-3" />
          {sc.label}
        </span>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <span className="font-semibold text-slate-600">{match.matchScore}%</span>
          <span>match</span>
        </div>
      </div>

      {/* Flow Visualization */}
      <div className="flex items-center gap-3 mb-4">
        {/* Source */}
        <div className="flex-1 bg-emerald-50/60 rounded-xl p-3">
          <p className="text-xs text-emerald-600 font-semibold mb-0.5">SURPLUS</p>
          <p className="text-sm font-bold text-slate-900 truncate">{match.farmer}</p>
          <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" />{match.farmerLocation}
          </p>
          <p className="text-xs font-semibold text-emerald-700 mt-1.5">{match.crop} · {match.quantity}</p>
        </div>

        {/* Arrow */}
        <div className="shrink-0 flex flex-col items-center gap-1">
          <ArrowRight className="w-5 h-5 text-emerald-400" />
          <span className="text-[10px] text-slate-400">{match.distance}</span>
        </div>

        {/* Destination */}
        <div className="flex-1 bg-blue-50/60 rounded-xl p-3">
          <p className="text-xs text-blue-600 font-semibold mb-0.5">DEMAND</p>
          <p className="text-sm font-bold text-slate-900 truncate">{match.demandRegion}</p>
          <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" />{match.demandState}
          </p>
          {match.eta !== "—" && (
            <p className="text-xs font-semibold text-blue-700 mt-1.5">ETA: {match.eta}</p>
          )}
        </div>
      </div>

      {/* Action */}
      {match.status === "pending" && (
        <Button
          onClick={() => onApprove(match.id)}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm h-9"
        >
          Approve Match
        </Button>
      )}
    </motion.div>
  );
}
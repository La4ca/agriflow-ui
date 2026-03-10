import React, { useState } from "react";
import { useAuth } from "../components/agriflow/AuthContext";
import { useSupplyRequests } from "../components/agriflow/SupplyRequestContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  ClipboardList, CheckCircle, XCircle, Truck, PackageCheck,
  Plus, Clock, AlertTriangle, ChevronDown, Shield
} from "lucide-react";

const urgencyColors = {
  critical: "bg-red-100 text-red-700 border-red-200",
  high:     "bg-orange-100 text-orange-700 border-orange-200",
  moderate: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low:      "bg-green-100 text-green-700 border-green-200",
};

const statusConfig = {
  pending:    { label: "Pending",    color: "text-amber-600",   bg: "bg-amber-50",    icon: Clock        },
  in_transit: { label: "In Transit", color: "text-blue-600",    bg: "bg-blue-50",     icon: Truck        },
  delivered:  { label: "Delivered",  color: "text-emerald-600", bg: "bg-emerald-50",  icon: PackageCheck },
  rejected:   { label: "Rejected",   color: "text-red-600",     bg: "bg-red-50",      icon: XCircle      },
  approved:   { label: "Approved",   color: "text-violet-600",  bg: "bg-violet-50",   icon: CheckCircle  },
};

import { COMMODITIES } from "../components/agriflow/mockData";
const SURPLUS_SOURCES = ["Carmen", "Dalaguete", "Badian", "Moalboal", "Sogod", "Catmon"];
const DEMAND_AREAS = ["Toledo City", "Alcoy", "Bogo City", "Danao City", "Naga City", "Cebu City", "Lapu-Lapu City"];
const CROPS = COMMODITIES;

function AccessDenied({ role }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <Shield className="w-12 h-12 text-slate-300 mb-3" />
      <p className="font-bold text-slate-700 text-lg">Access Restricted</p>
      <p className="text-slate-400 text-sm mt-1">Your role <span className="font-semibold text-slate-600 capitalize">{role}</span> does not have access to this section.</p>
    </div>
  );
}

function SubmitForm({ onClose }) {
  const { user } = useAuth();
  const { submitRequest } = useSupplyRequests();
  const [form, setForm] = useState({ crop: "", quantity: "", from: "", to: "", urgency: "high", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    submitRequest(form, user);
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); onClose && onClose(); }, 1500);
  };

  if (submitted) return (
    <div className="flex flex-col items-center justify-center py-10">
      <CheckCircle className="w-10 h-10 text-emerald-500 mb-2" />
      <p className="font-bold text-emerald-700">Request Submitted!</p>
      <p className="text-xs text-slate-400 mt-1">Awaiting approver review.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Crop / Commodity</label>
          <select required value={form.crop} onChange={e => setForm(f => ({ ...f, crop: e.target.value }))}
            className="w-full h-9 px-3 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400">
            <option value="">Select crop...</option>
            {CROPS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Quantity (kg)</label>
          <input required type="text" placeholder="e.g. 500 kg" value={form.quantity}
            onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))}
            className="w-full h-9 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Supply Source</label>
          <select required value={form.from} onChange={e => setForm(f => ({ ...f, from: e.target.value }))}
            className="w-full h-9 px-3 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400">
            <option value="">Select origin...</option>
            {SURPLUS_SOURCES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Destination (Demand Area)</label>
          <select required value={form.to} onChange={e => setForm(f => ({ ...f, to: e.target.value }))}
            className="w-full h-9 px-3 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400">
            <option value="">Select destination...</option>
            {DEMAND_AREAS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Urgency Level</label>
          <select value={form.urgency} onChange={e => setForm(f => ({ ...f, urgency: e.target.value }))}
            className="w-full h-9 px-3 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400">
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="moderate">Moderate</option>
            <option value="low">Low</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1">Notes (optional)</label>
          <input type="text" placeholder="Additional notes..." value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            className="w-full h-9 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400" />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        {onClose && <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-sm text-slate-500 hover:bg-slate-100">Cancel</button>}
        <button type="submit" className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors">
          Submit Request
        </button>
      </div>
    </form>
  );
}

function RequestCard({ req, showApprove, showReceive }) {
  const { user } = useAuth();
  const { approveRequest, rejectRequest, markReceived } = useSupplyRequests();
  const [rejectMode, setRejectMode] = useState(false);
  const [reason, setReason] = useState("");

  const sc = statusConfig[req.status] || statusConfig.pending;
  const StatusIcon = sc.icon;

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-slate-100 p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-400">{req.id}</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${urgencyColors[req.urgency] || "bg-slate-100 text-slate-500"}`}>
              {req.urgency?.toUpperCase()}
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${sc.bg} ${sc.color}`}>
              <StatusIcon className="w-2.5 h-2.5" />{sc.label}
            </span>
          </div>
          <p className="font-bold text-slate-900 mt-1">{req.crop} · {req.quantity}</p>
          <p className="text-xs text-slate-500">{req.from} → {req.to}</p>
        </div>
        <div className="text-right text-[10px] text-slate-400 shrink-0">
          <p>By {req.submittedBy}</p>
          <p>{req.submittedAt}</p>
        </div>
      </div>

      {req.notes && <p className="text-xs text-slate-500 bg-slate-50 rounded-lg px-3 py-2">📝 {req.notes}</p>}

      {req.status === "in_transit" && (
        <div>
          <div className="flex justify-between text-[10px] text-slate-400 mb-1">
            <span>🚚 {req.driver} · {req.plate}</span>
            <span>{Math.round(req.progress || 0)}% delivered</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div className="h-full bg-blue-500 rounded-full"
              animate={{ width: `${req.progress || 0}%` }} transition={{ duration: 0.8 }} />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Approved by {req.approvedBy} at {req.approvedAt}</p>
        </div>
      )}

      {req.status === "delivered" && (
        <div className="bg-emerald-50 rounded-xl px-3 py-2 text-xs text-emerald-700">
          ✅ Received by {req.receivedBy || "—"} at {req.receivedAt}
        </div>
      )}

      {req.status === "rejected" && (
        <div className="bg-red-50 rounded-xl px-3 py-2 text-xs text-red-700">
          ❌ Rejected by {req.rejectedBy}: {req.rejectReason}
        </div>
      )}

      {/* Actions */}
      {showApprove && req.status === "pending" && !rejectMode && (
        <div className="flex gap-2">
          <button onClick={() => approveRequest(req.id, user)}
            className="flex-1 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" /> Approve & Dispatch
          </button>
          <button onClick={() => setRejectMode(true)}
            className="px-4 py-1.5 rounded-xl border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 transition-colors flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" /> Reject
          </button>
        </div>
      )}

      {showApprove && req.status === "pending" && rejectMode && (
        <div className="space-y-2">
          <input type="text" placeholder="Reason for rejection..." value={reason}
            onChange={e => setReason(e.target.value)}
            className="w-full h-8 px-3 rounded-xl border border-red-200 text-xs focus:outline-none focus:ring-2 focus:ring-red-300" />
          <div className="flex gap-2">
            <button onClick={() => { rejectRequest(req.id, user, reason || "No reason provided"); setRejectMode(false); }}
              className="flex-1 py-1.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-semibold">Confirm Reject</button>
            <button onClick={() => setRejectMode(false)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs">Cancel</button>
          </div>
        </div>
      )}

      {showReceive && req.status === "in_transit" && (
        <button onClick={() => markReceived(req.id, user)}
          className="w-full py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5">
          <PackageCheck className="w-3.5 h-3.5" /> Mark as Received
        </button>
      )}
    </motion.div>
  );
}

export default function SupplyRequests() {
  const { user } = useAuth();
  const { requests } = useSupplyRequests();
  const { permissions: p, role } = user;
  const [showForm, setShowForm] = useState(false);

  const pending    = requests.filter(r => r.status === "pending");
  const inTransit  = requests.filter(r => r.status === "in_transit");
  const delivered  = requests.filter(r => r.status === "delivered");
  const rejected   = requests.filter(r => r.status === "rejected");

  const tabs = [
    p.canAddData    && { key: "submit",     label: "Submit Request",  icon: Plus,          count: null },
    p.canApprove    && { key: "pending",    label: "Pending Approval",icon: Clock,         count: pending.length },
    (p.canView)     && { key: "in_transit", label: "In Transit",      icon: Truck,         count: inTransit.length },
    (p.canApprove || p.canManageUsers) && { key: "delivered", label: "Delivered", icon: PackageCheck, count: delivered.length },
    p.canManageUsers && { key: "rejected",  label: "Rejected",        icon: XCircle,       count: rejected.length },
  ].filter(Boolean);

  const [activeTab, setActiveTab] = useState(tabs[0]?.key || "in_transit");

  const listFor = {
    submit:     [],
    pending:    pending,
    in_transit: inTransit,
    delivered:  delivered,
    rejected:   rejected,
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-emerald-600" /> Supply Requests
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">Manage supply dispatch requests and approvals</p>
        </div>
        {p.canAddData && (
          <button onClick={() => { setActiveTab("submit"); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors">
            <Plus className="w-4 h-4" /> New Request
          </button>
        )}
      </div>

      {/* Tab Bar */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map(tab => {
          const TabIcon = tab.icon;
          return (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === tab.key ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-500 hover:border-slate-300"
              }`}>
              <TabIcon className="w-3.5 h-3.5" />
              {tab.label}
              {tab.count !== null && tab.count > 0 && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center ${
                  activeTab === tab.key ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                }`}>{tab.count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

          {activeTab === "submit" && p.canAddData && (
            <div className="bg-white rounded-2xl border border-slate-100 p-5">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-600" /> New Supply Request
              </h3>
              <SubmitForm />
            </div>
          )}

          {activeTab === "submit" && !p.canAddData && <AccessDenied role={role} />}

          {activeTab === "pending" && (
            <div>
              {!p.canApprove ? <AccessDenied role={role} /> : pending.length === 0 ? (
                <div className="text-center py-16 text-slate-400 text-sm bg-white rounded-2xl border border-slate-100">
                  ✅ No pending requests at this time.
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {pending.map(r => <RequestCard key={r.id} req={r} showApprove={p.canApprove} showReceive={false} />)}
                </div>
              )}
            </div>
          )}

          {activeTab === "in_transit" && (
            <div>
              {inTransit.length === 0 ? (
                <div className="text-center py-16 text-slate-400 text-sm bg-white rounded-2xl border border-slate-100">
                  No deliveries currently in transit.
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {inTransit.map(r => (
                    <RequestCard key={r.id} req={r} showApprove={false} showReceive={p.canApprove || p.canManageUsers} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "delivered" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {delivered.length === 0 ? (
                <div className="text-center py-16 text-slate-400 text-sm bg-white rounded-2xl border border-slate-100 col-span-2">
                  No delivered shipments yet.
                </div>
              ) : delivered.map(r => <RequestCard key={r.id} req={r} showApprove={false} showReceive={false} />)}
            </div>
          )}

          {activeTab === "rejected" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {rejected.length === 0 ? (
                <div className="text-center py-16 text-slate-400 text-sm bg-white rounded-2xl border border-slate-100 col-span-2">
                  No rejected requests.
                </div>
              ) : rejected.map(r => <RequestCard key={r.id} req={r} showApprove={false} showReceive={false} />)}
            </div>
          )}

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
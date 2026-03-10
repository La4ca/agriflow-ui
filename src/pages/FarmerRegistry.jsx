import React, { useState } from "react";
import { farmers } from "../components/agriflow/mockData";
import { Plus, Search, UserCheck, UserX, Edit3, X, Sprout, Phone, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "../components/agriflow/AuthContext";

const emptyForm = { name: "", location: "", crops: "", hectares: "", contact: "", status: "active" };

export default function FarmerRegistry() {
  const { user } = useAuth();
  const [farmerList, setFarmerList] = useState(farmers);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const canEdit = user?.permissions?.canAddData;

  const filtered = farmerList.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = () => {
    const entry = {
      ...form,
      crops: form.crops.split(",").map(c => c.trim()),
      hectares: parseFloat(form.hectares) || 0,
      id: editId || Date.now(),
      lastHarvest: new Date().toISOString().slice(0, 10),
    };
    if (editId) {
      setFarmerList(prev => prev.map(f => f.id === editId ? entry : f));
    } else {
      setFarmerList(prev => [...prev, entry]);
    }
    setShowModal(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const openEdit = (farmer) => {
    setForm({ ...farmer, crops: farmer.crops.join(", ") });
    setEditId(farmer.id);
    setShowModal(true);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Farmer Registry</h2>
          <p className="text-sm text-slate-400 mt-0.5">Registered farms and agricultural producers in Cebu</p>
        </div>
        {canEdit && (
          <Button onClick={() => { setForm(emptyForm); setEditId(null); setShowModal(true); }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl gap-2">
            <Plus className="w-4 h-4" /> Add Farmer
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or location..."
          className="w-full h-10 pl-9 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-300 transition-all"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((farmer, i) => (
          <motion.div key={farmer.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl border border-slate-100 p-4 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm shadow">
                {farmer.name.split(" ").map(n => n[0]).join("").slice(0,2)}
              </div>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                farmer.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
              }`}>
                {farmer.status === "active" ? <><UserCheck className="w-3 h-3 inline mr-0.5" />Active</> : <><UserX className="w-3 h-3 inline mr-0.5" />Inactive</>}
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm">{farmer.name}</h4>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" />{farmer.location}</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {farmer.crops.map(c => (
                <span key={c} className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
                  <Sprout className="w-2.5 h-2.5 inline mr-0.5" />{c}
                </span>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500">
              <span>{farmer.hectares} ha</span>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{farmer.contact}</span>
            </div>
            {canEdit && (
              <Button variant="ghost" size="sm" className="w-full mt-2 text-xs text-slate-400 hover:text-slate-600" onClick={() => openEdit(farmer)}>
                <Edit3 className="w-3 h-3 mr-1" />Edit
              </Button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-bold text-slate-900">{editId ? "Edit Farmer" : "Add New Farmer"}</h3>
                <button onClick={() => setShowModal(false)}><X className="w-4 h-4 text-slate-400" /></button>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Full Name", key: "name", placeholder: "e.g. Pedro Batoy" },
                  { label: "Location", key: "location", placeholder: "e.g. Carmen, Cebu" },
                  { label: "Crops (comma-separated)", key: "crops", placeholder: "e.g. Corn, Vegetables" },
                  { label: "Hectares", key: "hectares", placeholder: "e.g. 3.5" },
                  { label: "Contact Number", key: "contact", placeholder: "+63-917-..." },
                ].map(field => (
                  <div key={field.key}>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">{field.label}</label>
                    <input
                      value={form[field.key]}
                      onChange={e => setForm(p => ({ ...p, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-300"
                    />
                  </div>
                ))}
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Status</label>
                  <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <Button onClick={handleSave} className="w-full mt-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl">
                {editId ? "Save Changes" : "Add Farmer"}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
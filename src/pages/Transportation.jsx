import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, ZoomControl, useMap } from "react-leaflet";
import L from "leaflet";
import { Truck, Package, MapPin, Clock, CheckCircle, AlertCircle, RefreshCw, Phone } from "lucide-react";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const INITIAL_VEHICLES = [
  { id: "TRK-01", driver: "Ernesto Labrador", plate: "CEB-1234",  phone: "+63-917-001-1111", cargo: "Rice & Corn",        weight: "1,800 kg", from: "Carmen",    to: "Toledo City",    status: "in_transit", progress: 62, lat: 10.4820, lng: 123.7800, speed: 48, fuel: 74, eta: "42 min" },
  { id: "TRK-02", driver: "Remy Cabañas",     plate: "CEB-5678",  phone: "+63-917-002-2222", cargo: "Sweet Potato",       weight: "950 kg",   from: "Dalaguete", to: "Alcoy",          status: "in_transit", progress: 78, lat: 9.7430,  lng: 123.5100, speed: 35, fuel: 52, eta: "18 min" },
  { id: "TRK-03", driver: "Mario Suarez",     plate: "CEB-9012",  phone: "+63-917-003-3333", cargo: "Rice & Coconut",     weight: "3,200 kg", from: "Catmon",    to: "Bogo City",      status: "in_transit", progress: 45, lat: 10.8900, lng: 124.0100, speed: 55, fuel: 88, eta: "28 min" },
  { id: "TRK-04", driver: "Lito Fuentes",     plate: "CEB-3456",  phone: "+63-917-004-4444", cargo: "Fresh Fish",         weight: "420 kg",   from: "Moalboal",  to: "Naga City",      status: "loading",    progress: 0,  lat: 9.8200,  lng: 123.4700, speed: 0,  fuel: 90, eta: "Pending" },
  { id: "TRK-05", driver: "Cora Dela Peña",   plate: "CEB-7890",  phone: "+63-917-005-5555", cargo: "Vegetables Mix",     weight: "2,100 kg", from: "Sogod",     to: "Danao City",     status: "loading",    progress: 0,  lat: 10.6700, lng: 124.0000, speed: 0,  fuel: 65, eta: "Pending" },
  { id: "TRK-06", driver: "Ben Magallanes",   plate: "CEB-2345",  phone: "+63-917-006-6666", cargo: "Root Crops",         weight: "1,400 kg", from: "Badian",    to: "Dalaguete",      status: "delivered",  progress: 100,lat: 9.7628,  lng: 123.5344, speed: 0,  fuel: 41, eta: "Delivered" },
  { id: "TRK-07", driver: "Jun Apostol",      plate: "CEB-6789",  phone: "+63-917-007-7777", cargo: "Fruits & Vegetables",weight: "1,100 kg", from: "Danao",     to: "Cebu City",      status: "in_transit", progress: 30, lat: 10.4300, lng: 123.9800, speed: 62, fuel: 79, eta: "55 min" },
];

const ROUTES = [
  { vehicleId: "TRK-01", points: [[10.5921, 124.0120], [10.4820, 123.7800], [10.3765, 123.6394]], color: "#16a34a" },
  { vehicleId: "TRK-02", points: [[9.8700, 123.5400], [9.7430, 123.5100], [9.7278, 123.4958]], color: "#2563eb" },
  { vehicleId: "TRK-03", points: [[10.7556, 124.0188], [10.8900, 124.0100], [11.0544, 124.0056]], color: "#7c3aed" },
  { vehicleId: "TRK-07", points: [[10.5217, 124.0264], [10.4300, 123.9800], [10.3157, 123.8854]], color: "#f59e0b" },
];

const statusConfig = {
  in_transit: { label: "In Transit", color: "text-blue-600",    bg: "bg-blue-50",    dot: "bg-blue-500",    icon: Truck        },
  loading:    { label: "Loading",    color: "text-amber-600",   bg: "bg-amber-50",   dot: "bg-amber-500",   icon: Package      },
  delivered:  { label: "Delivered",  color: "text-emerald-600", bg: "bg-emerald-50", dot: "bg-emerald-500", icon: CheckCircle  },
  delayed:    { label: "Delayed",    color: "text-red-600",     bg: "bg-red-50",     dot: "bg-red-500",     icon: AlertCircle  },
};

function createTruckIcon(color) {
  return L.divIcon({
    html: `<div style="
      background:${color};
      width:28px;height:28px;border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      border:2px solid white;
      box-shadow:0 2px 6px rgba(0,0,0,0.3);
      display:flex;align-items:center;justify-content:center;
    "><div style="transform:rotate(45deg);color:white;font-size:11px;font-weight:bold;text-align:center;line-height:24px;">🚚</div></div>`,
    className: "",
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });
}

function LiveTicker({ vehicles }) {
  const active = vehicles.filter(v => v.status === "in_transit").length;
  return (
    <div className="flex flex-wrap gap-3 text-xs">
      {[
        { label: "In Transit", value: active, color: "text-blue-600 bg-blue-50" },
        { label: "Loading",    value: vehicles.filter(v => v.status === "loading").length,   color: "text-amber-600 bg-amber-50"   },
        { label: "Delivered",  value: vehicles.filter(v => v.status === "delivered").length, color: "text-emerald-600 bg-emerald-50"},
      ].map(s => (
        <div key={s.label} className={`px-3 py-1.5 rounded-full font-semibold ${s.color}`}>
          {s.value} {s.label}
        </div>
      ))}
    </div>
  );
}

export default function Transportation() {
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [selected, setSelected] = useState(null);
  const [tick, setTick] = useState(0);
  const [filter, setFilter] = useState("all");

  // Simulate live movement every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles(prev => prev.map(v => {
        if (v.status !== "in_transit") return v;
        const newProgress = Math.min(100, v.progress + Math.random() * 2.5);
        const newStatus = newProgress >= 100 ? "delivered" : "in_transit";
        // Slightly jitter lat/lng to simulate movement
        return {
          ...v,
          progress: newProgress,
          status: newStatus,
          speed: newStatus === "delivered" ? 0 : Math.round(35 + Math.random() * 30),
          lat: v.lat + (Math.random() - 0.5) * 0.003,
          lng: v.lng + (Math.random() - 0.5) * 0.003,
          eta: newStatus === "delivered" ? "Delivered" : v.eta,
        };
      }));
      setTick(t => t + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === "all" ? vehicles : vehicles.filter(v => v.status === filter);
  const truckColors = { "TRK-01": "#16a34a", "TRK-02": "#2563eb", "TRK-03": "#7c3aed", "TRK-04": "#f59e0b", "TRK-05": "#f97316", "TRK-06": "#6b7280", "TRK-07": "#f59e0b" };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Truck className="w-5 h-5 text-emerald-600" /> Transportation Tracker
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">Live vehicle tracking across Cebu Province</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live → updates every 4s
        </div>
      </div>

      {/* Summary */}
      <LiveTicker vehicles={vehicles} />

      {/* Map + Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Map */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">Live Map</span>
            <span className="text-xs text-slate-400 flex items-center gap-1"><RefreshCw className="w-3 h-3" />Tick #{tick}</span>
          </div>
          <div className="h-[460px]">
            <MapContainer center={[10.3157, 123.8854]} zoom={9} className="h-full w-full z-0" zoomControl={false}>
              <ZoomControl position="bottomright" />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {/* Route paths */}
              {ROUTES.map(route => (
                <Polyline key={route.vehicleId} positions={route.points}
                  pathOptions={{ color: route.color, weight: 2.5, opacity: 0.5, dashArray: "8 5" }} />
              ))}
              {/* Vehicle markers */}
              {vehicles.filter(v => v.status !== "delivered").map(v => (
                <Marker key={v.id} position={[v.lat, v.lng]} icon={createTruckIcon(truckColors[v.id] || "#16a34a")}
                  eventHandlers={{ click: () => setSelected(v) }}>
                  <Popup>
                    <div className="font-sans text-xs min-w-[180px] p-1">
                      <p className="font-bold text-sm mb-1">{v.id} — {v.driver}</p>
                      <div className="space-y-1 text-slate-600">
                        <div className="flex justify-between"><span>Cargo</span><span className="font-semibold text-slate-900">{v.cargo}</span></div>
                        <div className="flex justify-between"><span>Weight</span><span className="font-semibold">{v.weight}</span></div>
                        <div className="flex justify-between"><span>Route</span><span className="font-semibold">{v.from} → {v.to}</span></div>
                        <div className="flex justify-between"><span>Speed</span><span className="font-semibold text-blue-600">{v.speed} km/h</span></div>
                        <div className="flex justify-between"><span>ETA</span><span className="font-semibold text-emerald-600">{v.eta}</span></div>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>

        {/* Vehicle List */}
        <div className="bg-white rounded-2xl border border-slate-100 flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100">
            <div className="flex gap-1.5 flex-wrap">
              {["all", "in_transit", "loading", "delivered"].map(s => (
                <button key={s} onClick={() => setFilter(s)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${filter === s ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
                  {s === "all" ? "All" : s === "in_transit" ? "In Transit" : s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
            {filtered.map((v, i) => {
              const sc = statusConfig[v.status];
              const StatusIcon = sc.icon;
              const isSelected = selected?.id === v.id;
              return (
                <motion.div key={v.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  onClick={() => setSelected(isSelected ? null : v)}
                  className={`p-3.5 cursor-pointer transition-colors ${isSelected ? "bg-emerald-50/50" : "hover:bg-slate-50"}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-xl shrink-0 ${sc.bg}`}>
                      <StatusIcon className={`w-4 h-4 ${sc.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-xs font-bold text-slate-900">{v.id}</span>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${sc.bg} ${sc.color}`}>{sc.label}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{v.driver}</p>
                      <p className="text-xs text-slate-700 font-medium mt-0.5 truncate">{v.cargo} · {v.weight}</p>
                      <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-400">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">{v.from} → {v.to}</span>
                      </div>
                      {v.status === "in_transit" && (
                        <div className="mt-2">
                          <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                            <span>Progress</span>
                            <span className="font-semibold text-slate-600">{Math.round(v.progress)}%</span>
                          </div>
                          <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div className="h-full bg-blue-500 rounded-full"
                              animate={{ width: `${v.progress}%` }} transition={{ duration: 0.8 }} />
                          </div>
                          <div className="flex justify-between mt-1 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />ETA: {v.eta}</span>
                            <span>{v.speed} km/h</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Vehicle Detail */}
      {selected && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-slate-100 p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900">Vehicle Detail — {selected.id}</h3>
            <button onClick={() => setSelected(null)} className="text-xs text-slate-400 hover:text-slate-600">Close</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Driver",    value: selected.driver,  },
              { label: "Plate No.", value: selected.plate    },
              { label: "Contact",   value: selected.phone    },
              { label: "Cargo",     value: selected.cargo    },
              { label: "Weight",    value: selected.weight   },
              { label: "Origin",    value: selected.from     },
              { label: "Destination",value: selected.to      },
              { label: "Fuel",      value: `${selected.fuel}%` },
            ].map(item => (
              <div key={item.label} className="bg-slate-50 rounded-xl p-3">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">{item.label}</p>
                <p className="text-sm font-bold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
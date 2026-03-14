import React, { useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, Polyline, ZoomControl } from "react-leaflet";
import { mapMarkers, surplusMatches } from "./mockData";
import { Droplets, Wheat, AlertTriangle, Layers } from "lucide-react";
import "leaflet/dist/leaflet.css";

const urgencyStyles = {
  critical: { color: "#b91c1c", fill: "#ef4444", label: "Critical", radius: 14 },
  high:     { color: "#c2410c", fill: "#f97316", label: "High",     radius: 11 },
  moderate: { color: "#b45309", fill: "#f59e0b", label: "Moderate", radius: 9  },
  low:      { color: "#15803d", fill: "#22c55e", label: "Low",      radius: 7  },
};

const routeLines = [
  { from: [10.5921, 124.0120], to: [10.3765, 123.6394], status: "matched"    },
  { from: [9.7900,  123.4300], to: [9.7628,  123.5344], status: "in_transit" },
  { from: [10.7556, 124.0188], to: [11.0544, 124.0056], status: "in_transit" },
];

export default function LiveMap() {
  const [activeLayers, setActiveLayers] = useState({ demand: true, surplus: true, water: true, routes: true });
  const [selectedMarker, setSelectedMarker] = useState(null);

  const toggleLayer = (key) => setActiveLayers(prev => ({ ...prev, [key]: !prev[key] }));

  const demandMarkers = mapMarkers.filter(m => m.type === "demand");
  const surplusMarkersData = mapMarkers.filter(m => m.type === "surplus");
  const waterMarkersData = mapMarkers.filter(m => m.type === "water");

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center gap-3 justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900">Live Interactive Map</h3>
          <p className="text-xs text-slate-400 mt-0.5">Cebu Province → Demand zones, surplus sources & water stations</p>
        </div>
        {/* Layer Toggles */}
        <div className="flex flex-wrap gap-2">
          {[
            { key: "demand",  label: "Demand Zones", icon: AlertTriangle, color: "text-red-500" },
            { key: "surplus", label: "Surplus",       icon: Wheat,         color: "text-emerald-600" },
            { key: "water",   label: "Water",         icon: Droplets,      color: "text-blue-500" },
            { key: "routes",  label: "Routes",        icon: Layers,        color: "text-violet-500" },
          ].map(({ key, label, icon: Icon, color }) => (
            <button
              key={key}
              onClick={() => toggleLayer(key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                activeLayers[key]
                  ? `bg-slate-900 text-white border-slate-900`
                  : `bg-white text-slate-400 border-slate-200 hover:border-slate-300`
              }`}
            >
              <Icon className="w-3 h-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="h-[500px] relative">
        <MapContainer
          center={[10.3157, 123.8854]}
          zoom={9}
          className="h-full w-full z-0"
          zoomControl={false}
        >
          <ZoomControl position="bottomright" />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Route Lines */}
          {activeLayers.routes && routeLines.map((route, i) => (
            <Polyline
              key={i}
              positions={[route.from, route.to]}
              pathOptions={{
                color: route.status === "matched" ? "#16a34a" : "#2563eb",
                weight: 2.5,
                dashArray: route.status === "in_transit" ? "6 4" : undefined,
                opacity: 0.7,
              }}
            />
          ))}

          {/* Demand Markers */}
          {activeLayers.demand && demandMarkers.map(marker => {
            const style = urgencyStyles[marker.urgency];
            return (
              <CircleMarker
                key={marker.id}
                center={[marker.lat, marker.lng]}
                radius={style.radius}
                pathOptions={{
                  color: style.color,
                  fillColor: style.fill,
                  fillOpacity: selectedMarker?.id === marker.id ? 0.85 : 0.45,
                  weight: 2.5,
                }}
                eventHandlers={{ click: () => setSelectedMarker(selectedMarker?.id === marker.id ? null : marker) }}
              >
                <Popup>
                  <div className="font-sans text-xs min-w-[210px] p-1">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: style.fill }} />
                      <span className="font-bold text-sm text-slate-900">{marker.label}</span>
                    </div>
                    <div className="space-y-1.5 text-slate-600">
                      <div className="flex justify-between">
                        <span>Urgency</span>
                        <span className="font-bold" style={{ color: style.fill }}>{style.label}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Priority Score</span>
                        <span className="font-bold text-slate-900">{marker.score} / 100</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Supply Needed</span>
                        <span className="font-bold text-red-600">{marker.stockNeeded?.toLocaleString()} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Stock Left</span>
                        <span className={`font-bold ${marker.stockLeft < 300 ? "text-red-600" : "text-amber-600"}`}>{marker.stockLeft?.toLocaleString()} kg</span>
                      </div>
                      {/* Stock level bar */}
                      <div>
                        <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                          <span>Stock Level</span>
                          <span>{Math.round((marker.stockLeft / marker.stockNeeded) * 100)}%</span>
                        </div>
                        <div style={{ height: 5, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
                          <div style={{
                            height: "100%", borderRadius: 4,
                            width: `${Math.round((marker.stockLeft / marker.stockNeeded) * 100)}%`,
                            background: marker.stockLeft / marker.stockNeeded < 0.2 ? "#ef4444" : marker.stockLeft / marker.stockNeeded < 0.5 ? "#f59e0b" : "#16a34a"
                          }} />
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span>Population</span>
                        <span className="font-semibold text-slate-900">{marker.population}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shortage</span>
                        <span className="font-semibold text-slate-900 text-right max-w-[100px]">{marker.shortage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Water Level</span>
                        <span className={`font-semibold ${marker.waterLevel < 50 ? "text-red-600" : "text-emerald-600"}`}>{marker.waterLevel}%</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}

          {/* Surplus Markers */}
          {activeLayers.surplus && surplusMarkersData.map(marker => (
            <CircleMarker
              key={marker.id}
              center={[marker.lat, marker.lng]}
              radius={9}
              pathOptions={{ color: "#15803d", fillColor: "#16a34a", fillOpacity: 0.7, weight: 2, dashArray: "4 2" }}
            >
              <Popup>
                <div className="font-sans text-xs min-w-[180px] p-1">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <p className="font-bold text-sm text-slate-900">{marker.label}</p>
                  </div>
                  <div className="space-y-1.5 text-slate-600">
                    <div className="flex justify-between">
                      <span>Crop</span>
                      <span className="font-bold text-emerald-700">{marker.crop}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Stock Available</span>
                      <span className="font-bold text-emerald-600">{marker.stockAvailable?.toLocaleString()} kg</span>
                    </div>
                    {/* Stock bar */}
                    <div>
                      <div style={{ height: 5, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
                        <div style={{
                          height: "100%", borderRadius: 4,
                          width: `${Math.min(100, Math.round((marker.stockAvailable / 3200) * 100))}%`,
                          background: "#16a34a"
                        }} />
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span>Location</span>
                      <span className="font-semibold text-slate-900">{marker.farmer}</span>
                    </div>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}

          {/* Water Markers */}
          {activeLayers.water && waterMarkersData.map(marker => (
            <CircleMarker
              key={marker.id}
              center={[marker.lat, marker.lng]}
              radius={7}
              pathOptions={{
                color: "#1d4ed8",
                fillColor: marker.status === "low" ? "#ef4444" : "#3b82f6",
                fillOpacity: 0.6,
                weight: 2,
              }}
            >
              <Popup>
                <div className="font-sans text-xs min-w-[140px] p-1">
                  <p className="font-bold text-sm text-slate-900 mb-1">{marker.label}</p>
                  <div className="space-y-1 text-slate-600">
                    <div className="flex justify-between">
                      <span>Level</span>
                      <span className={`font-semibold ${marker.level < 55 ? "text-red-600" : "text-blue-600"}`}>{marker.level}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status</span>
                      <span className={`font-semibold capitalize ${marker.status === "low" ? "text-red-600" : "text-emerald-600"}`}>{marker.status}</span>
                    </div>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      {/* Legend */}
      <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/50">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Legend</span>
          {Object.entries(urgencyStyles).map(([key, style]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: style.color, background: style.fill, opacity: 0.7 }} />
              <span className="text-xs text-slate-600 font-medium">{style.label}</span>
            </div>
          ))}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full border-2 border-dashed border-emerald-700" style={{ background: "#16a34a", opacity: 0.7 }} />
            <span className="text-xs text-slate-600 font-medium">Surplus Source</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full border-2 border-blue-700" style={{ background: "#3b82f6", opacity: 0.7 }} />
            <span className="text-xs text-slate-600 font-medium">Water Station</span>
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <div className="w-6 h-0.5 bg-emerald-600 rounded" />
            <span className="text-xs text-slate-500">Active Route</span>
            <div className="w-6 h-0.5 bg-blue-600 rounded ml-2" style={{ borderTop: "2px dashed #2563eb", background: "transparent" }} />
            <span className="text-xs text-slate-500">In Transit</span>
          </div>
        </div>
      </div>
    </div>
  );
}
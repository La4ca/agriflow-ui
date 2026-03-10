import React, { createContext, useContext, useState, useEffect } from "react";

const INITIAL_REQUESTS = [
  {
    id: "REQ-001", submittedBy: "Carlo Mendoza", crop: "Rice & Vegetables",
    quantity: "500 kg", from: "Carmen", to: "Toledo City", urgency: "critical",
    status: "pending", submittedAt: "2026-03-10 08:30",
    notes: "Urgent — stock at Toledo depleted", truckId: null,
  },
  {
    id: "REQ-002", submittedBy: "Carlo Mendoza", crop: "Sweet Potato",
    quantity: "300 kg", from: "Dalaguete", to: "Alcoy", urgency: "critical",
    status: "pending", submittedAt: "2026-03-10 09:00",
    notes: "Critical shortage in Alcoy", truckId: null,
  },
  {
    id: "REQ-003", submittedBy: "Carlo Mendoza", crop: "Fresh Vegetables",
    quantity: "800 kg", from: "Sogod", to: "Danao City", urgency: "high",
    status: "in_transit", approvedBy: "Ana Reyes", approvedAt: "2026-03-09 14:00",
    submittedAt: "2026-03-09 12:00", notes: "Regular supply run",
    truckId: "TRK-07", driver: "Jun Apostol", plate: "CEB-6789",
    lat: 10.4300, lng: 123.9800, progress: 30,
  },
  {
    id: "REQ-004", submittedBy: "Carlo Mendoza", crop: "Coconut Products",
    quantity: "1,200 kg", from: "Catmon", to: "Bogo City", urgency: "high",
    status: "delivered", approvedBy: "Ana Reyes", approvedAt: "2026-03-09 10:00",
    submittedAt: "2026-03-09 08:00", receivedAt: "2026-03-09 18:00",
    notes: "", truckId: "TRK-03",
  },
];

let requestCounter = 5;
const AVAILABLE_TRUCKS = [
  { id: "TRK-A", driver: "Ernesto Labrador", plate: "CEB-1234", phone: "+63-917-001-1111", fuel: 88 },
  { id: "TRK-B", driver: "Remy Cabañas",     plate: "CEB-5678", phone: "+63-917-002-2222", fuel: 72 },
  { id: "TRK-C", driver: "Mario Suarez",     plate: "CEB-9012", phone: "+63-917-003-3333", fuel: 65 },
  { id: "TRK-D", driver: "Lito Fuentes",     plate: "CEB-3456", phone: "+63-917-004-4444", fuel: 90 },
];

const SupplyRequestContext = createContext(null);

export function SupplyRequestProvider({ children }) {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  const submitRequest = (data, user) => {
    const newReq = {
      id: `REQ-00${requestCounter++}`,
      submittedBy: user.name,
      ...data,
      status: "pending",
      submittedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
      truckId: null,
    };
    setRequests(prev => [newReq, ...prev]);
    return newReq;
  };

  const approveRequest = (requestId, user) => {
    const truck = AVAILABLE_TRUCKS[Math.floor(Math.random() * AVAILABLE_TRUCKS.length)];
    setRequests(prev => prev.map(r =>
      r.id === requestId ? {
        ...r,
        status: "in_transit",
        approvedBy: user.name,
        approvedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
        truckId: truck.id,
        driver: truck.driver,
        plate: truck.plate,
        phone: truck.phone,
        fuel: truck.fuel,
        progress: 5,
        speed: 45,
        lat: 10.5 + (Math.random() - 0.5) * 0.5,
        lng: 123.8 + (Math.random() - 0.5) * 0.3,
      } : r
    ));
  };

  const rejectRequest = (requestId, user, reason) => {
    setRequests(prev => prev.map(r =>
      r.id === requestId ? {
        ...r, status: "rejected",
        rejectedBy: user.name,
        rejectedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
        rejectReason: reason,
      } : r
    ));
  };

  const markReceived = (requestId, user) => {
    setRequests(prev => prev.map(r =>
      r.id === requestId ? {
        ...r, status: "delivered",
        receivedBy: user.name,
        receivedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
        progress: 100,
      } : r
    ));
  };

  // Simulate in-transit progress
  React.useEffect(() => {
    const interval = setInterval(() => {
      setRequests(prev => prev.map(r => {
        if (r.status !== "in_transit") return r;
        const newProgress = Math.min(98, (r.progress || 5) + Math.random() * 2);
        return {
          ...r,
          progress: newProgress,
          speed: Math.round(35 + Math.random() * 30),
          lat: (r.lat || 10.4) + (Math.random() - 0.5) * 0.003,
          lng: (r.lng || 123.8) + (Math.random() - 0.5) * 0.003,
        };
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SupplyRequestContext.Provider value={{ requests, submitRequest, approveRequest, rejectRequest, markReceived }}>
      {children}
    </SupplyRequestContext.Provider>
  );
}

export function useSupplyRequests() {
  const ctx = useContext(SupplyRequestContext);
  if (!ctx) throw new Error("useSupplyRequests must be used within SupplyRequestProvider");
  return ctx;
}
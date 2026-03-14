// AgriFlow Mock Data — Cebu, Philippines Focus

export const MOCK_USERS = [
    { id: 1, email: "admin@agriflow.ph", password: "admin123", name: "Laica Cabatana", role: "admin", avatar: "LC", department: "System Administration" },
    { id: 2, email: "monitor@agriflow.ph", password: "monitor123", name: "Shyna Labay", role: "monitor", avatar: "SL", department: "Field Monitoring" },
    { id: 3, email: "approver@agriflow.ph", password: "approve123", name: "Seth Canencia", role: "approver", avatar: "SC", department: "Logistics & Approval" },
    { id: 4, email: "dataentry@agriflow.ph", password: "data123", name: "Jusha Arcilla", role: "data_entry", avatar: "JA", department: "Data Management" },
  ];
  
  export const ROLE_PERMISSIONS = {
    admin:      { canView: true, canApprove: true, canAddData: true, canManageUsers: true },
    approver:   { canView: true, canApprove: true, canAddData: false, canManageUsers: false },
    data_entry: { canView: true, canApprove: false, canAddData: true, canManageUsers: false },
    monitor:    { canView: true, canApprove: false, canAddData: false, canManageUsers: false },
  };
  
  export const kpiMetrics = {
    totalSurplus: { value: 8640, unit: "kg", change: +6.2, label: "Total Surplus Available" },
    criticalZones: { value: 4, unit: "areas", change: -8.3, label: "Critical Shortage Zones" },
    waterIndex: { value: 68.4, unit: "%", change: -3.1, label: "Water Availability Index" },
    matchRate: { value: 88.5, unit: "%", change: +4.2, label: "Surplus Match Rate" },
    farmsActive: { value: 342, unit: "farms", change: +2.8, label: "Active Farms in Cebu" },
    deliveries: { value: 41, unit: "today", change: +11.0, label: "Deliveries In Transit" },
  };
  
  export const priorityRegions = [
    { id: 1,  region: "Toledo City",       area: "Western Cebu",    score: 95, urgency: "critical", population: "188K", shortage: "Rice, Vegetables",       lastUpdated: "1 hour ago",   lat: 10.3765, lng: 123.6394 },
    { id: 2,  region: "Alcoy",             area: "Southern Cebu",   score: 91, urgency: "critical", population: "18K",  shortage: "All Staples",             lastUpdated: "2 hours ago",  lat: 9.7278,  lng: 123.4958 },
    { id: 3,  region: "Dalaguete",         area: "Southern Cebu",   score: 89, urgency: "critical", population: "54K",  shortage: "Rice, Corn, Fish",        lastUpdated: "3 hours ago",  lat: 9.7628,  lng: 123.5344 },
    { id: 4,  region: "Bogo City",         area: "Northern Cebu",   score: 86, urgency: "critical", population: "96K",  shortage: "Vegetables, Dairy",       lastUpdated: "1 hour ago",   lat: 11.0544, lng: 124.0056 },
    { id: 5,  region: "Danao City",        area: "North Cebu",      score: 81, urgency: "high",     population: "171K", shortage: "Fruits, Pulses",          lastUpdated: "4 hours ago",  lat: 10.5217, lng: 124.0264 },
    { id: 6,  region: "Naga City",         area: "Southern Metro",  score: 78, urgency: "high",     population: "112K", shortage: "Root Crops, Vegetables",  lastUpdated: "5 hours ago",  lat: 10.2139, lng: 123.7583 },
    { id: 7,  region: "Catmon",            area: "Northern Cebu",   score: 74, urgency: "high",     population: "35K",  shortage: "Rice, Coconut Products",  lastUpdated: "6 hours ago",  lat: 10.7203, lng: 124.0130 },
    { id: 8,  region: "Cebu City",         area: "Metro Cebu",      score: 65, urgency: "moderate", population: "964K", shortage: "Vegetables, Fish",        lastUpdated: "2 hours ago",  lat: 10.3157, lng: 123.8854 },
    { id: 9,  region: "Lapu-Lapu City",    area: "Metro Cebu",      score: 62, urgency: "moderate", population: "497K", shortage: "Vegetables, Grains",      lastUpdated: "3 hours ago",  lat: 10.3103, lng: 123.9494 },
    { id: 10, region: "Mandaue City",      area: "Metro Cebu",      score: 58, urgency: "moderate", population: "364K", shortage: "Fresh Produce",           lastUpdated: "4 hours ago",  lat: 10.3236, lng: 123.9223 },
    { id: 11, region: "Talisay City",      area: "South Metro",     score: 50, urgency: "moderate", population: "248K", shortage: "Fruits, Vegetables",      lastUpdated: "7 hours ago",  lat: 10.2447, lng: 123.8485 },
    { id: 12, region: "San Fernando",      area: "Southern Cebu",   score: 39, urgency: "low",      population: "94K",  shortage: "Seasonal shortfall",      lastUpdated: "10 hours ago", lat: 10.1614, lng: 123.7083 },
    { id: 13, region: "Minglanilla",       area: "South Metro",     score: 35, urgency: "low",      population: "111K", shortage: "Minor deficit",           lastUpdated: "12 hours ago", lat: 10.2444, lng: 123.7993 },
    { id: 14, region: "Consolacion",       area: "North Metro",     score: 30, urgency: "low",      population: "134K", shortage: "Minimal shortage",        lastUpdated: "14 hours ago", lat: 10.3747, lng: 123.9575 },
    { id: 15, region: "Carmen",            area: "Central Cebu",    score: 28, urgency: "low",      population: "80K",  shortage: "None significant",        lastUpdated: "1 day ago",    lat: 10.5921, lng: 124.0120 },
  ];
  
  export const surplusMatches = [
    { id: 1, farmer: "Batoy Farm",         farmerLocation: "Carmen, Cebu",         crop: "Corn & Vegetables", quantity: "1,800 kg", demandRegion: "Toledo City",    demandState: "Western Cebu",   status: "matched",    eta: "3 hours",    distance: "72 km",  matchScore: 97 },
    { id: 2, farmer: "Dalaguete Growers",  farmerLocation: "Dalaguete, Cebu",      crop: "Sweet Potato",      quantity: "950 kg",  demandRegion: "Alcoy",          demandState: "Southern Cebu",  status: "in_transit", eta: "1.5 hours",  distance: "18 km",  matchScore: 93 },
    { id: 3, farmer: "Northern Harvest Co",farmerLocation: "Catmon, Cebu",         crop: "Rice & Coconut",    quantity: "3,200 kg",demandRegion: "Bogo City",      demandState: "Northern Cebu",  status: "in_transit", eta: "2 hours",    distance: "35 km",  matchScore: 91 },
    { id: 4, farmer: "Moalboal Fishers",   farmerLocation: "Moalboal, Cebu",       crop: "Fresh Fish",        quantity: "420 kg",  demandRegion: "Naga City",      demandState: "Southern Metro", status: "pending",    eta: "—",          distance: "58 km",  matchScore: 86 },
    { id: 5, farmer: "Sogod Agri Coop",    farmerLocation: "Sogod, Cebu",          crop: "Vegetables Mix",    quantity: "2,100 kg",demandRegion: "Danao City",     demandState: "North Cebu",     status: "pending",    eta: "—",          distance: "64 km",  matchScore: 82 },
    { id: 6, farmer: "Badian Valley Farm", farmerLocation: "Badian, Cebu",         crop: "Root Crops",        quantity: "1,400 kg",demandRegion: "Dalaguete",      demandState: "Southern Cebu",  status: "matched",    eta: "4 hours",    distance: "42 km",  matchScore: 88 },
  ];
  
  export const mapMarkers = [
    // Demand Zones — score = priority score (how much supply is needed, higher = more urgent)
    { id: 1,  lat: 10.3765, lng: 123.6394, type: "demand", label: "Toledo City",     urgency: "critical", population: "188K", shortage: "Rice, Vegetables",      waterLevel: 45, score: 95, stockLeft: 120,  stockNeeded: 2400 },
    { id: 2,  lat: 9.7278,  lng: 123.4958, type: "demand", label: "Alcoy",           urgency: "critical", population: "18K",  shortage: "All Staples",           waterLevel: 38, score: 91, stockLeft: 45,   stockNeeded: 800  },
    { id: 3,  lat: 9.7628,  lng: 123.5344, type: "demand", label: "Dalaguete",       urgency: "critical", population: "54K",  shortage: "Rice, Corn, Fish",      waterLevel: 42, score: 89, stockLeft: 210,  stockNeeded: 1600 },
    { id: 4,  lat: 11.0544, lng: 124.0056, type: "demand", label: "Bogo City",       urgency: "critical", population: "96K",  shortage: "Vegetables, Dairy",     waterLevel: 52, score: 86, stockLeft: 380,  stockNeeded: 2100 },
    { id: 5,  lat: 10.5217, lng: 124.0264, type: "demand", label: "Danao City",      urgency: "high",     population: "171K", shortage: "Fruits, Pulses",        waterLevel: 61, score: 81, stockLeft: 540,  stockNeeded: 1800 },
    { id: 6,  lat: 10.2139, lng: 123.7583, type: "demand", label: "Naga City",       urgency: "high",     population: "112K", shortage: "Root Crops",            waterLevel: 65, score: 78, stockLeft: 620,  stockNeeded: 1500 },
    { id: 7,  lat: 10.7203, lng: 124.0130, type: "demand", label: "Catmon",          urgency: "high",     population: "35K",  shortage: "Rice, Coconut",         waterLevel: 58, score: 74, stockLeft: 290,  stockNeeded: 900  },
    { id: 8,  lat: 10.3157, lng: 123.8854, type: "demand", label: "Cebu City",       urgency: "moderate", population: "964K", shortage: "Vegetables, Fish",      waterLevel: 72, score: 65, stockLeft: 2100, stockNeeded: 4200 },
    { id: 9,  lat: 10.3103, lng: 123.9494, type: "demand", label: "Lapu-Lapu City",  urgency: "moderate", population: "497K", shortage: "Vegetables",            waterLevel: 74, score: 62, stockLeft: 1400, stockNeeded: 2800 },
    { id: 10, lat: 10.3236, lng: 123.9223, type: "demand", label: "Mandaue City",    urgency: "moderate", population: "364K", shortage: "Fresh Produce",         waterLevel: 70, score: 58, stockLeft: 980,  stockNeeded: 1900 },
    { id: 11, lat: 10.2447, lng: 123.8485, type: "demand", label: "Talisay City",    urgency: "moderate", population: "248K", shortage: "Fruits",                waterLevel: 68, score: 50, stockLeft: 760,  stockNeeded: 1200 },
    { id: 12, lat: 10.1614, lng: 123.7083, type: "demand", label: "San Fernando",    urgency: "low",      population: "94K",  shortage: "Seasonal",              waterLevel: 80, score: 39, stockLeft: 1100, stockNeeded: 1400 },
    { id: 13, lat: 10.2444, lng: 123.7993, type: "demand", label: "Minglanilla",     urgency: "low",      population: "111K", shortage: "Minor deficit",         waterLevel: 78, score: 35, stockLeft: 1250, stockNeeded: 1500 },
    { id: 14, lat: 10.3747, lng: 123.9575, type: "demand", label: "Consolacion",     urgency: "low",      population: "134K", shortage: "Minimal",               waterLevel: 82, score: 30, stockLeft: 1600, stockNeeded: 1800 },
    // Surplus Sources — stockAvailable = kg on hand ready to dispatch
    { id: 15, lat: 10.5921, lng: 124.0120, type: "surplus", label: "Batoy Farm",           crop: "Corn & Vegetables", qty: "1,800 kg",  stockAvailable: 1800, farmer: "Carmen"    },
    { id: 16, lat: 9.7900,  lng: 123.4300, type: "surplus", label: "Badian Valley Farm",   crop: "Root Crops",        qty: "1,400 kg",  stockAvailable: 1400, farmer: "Badian"    },
    { id: 17, lat: 9.8200,  lng: 123.4700, type: "surplus", label: "Moalboal Fishers",     crop: "Fresh Fish",        qty: "420 kg",    stockAvailable: 420,  farmer: "Moalboal"  },
    { id: 18, lat: 10.6700, lng: 124.0000, type: "surplus", label: "Sogod Agri Coop",      crop: "Vegetables Mix",    qty: "2,100 kg",  stockAvailable: 2100, farmer: "Sogod"     },
    { id: 19, lat: 10.7556, lng: 124.0188, type: "surplus", label: "Northern Harvest Co",  crop: "Rice & Coconut",    qty: "3,200 kg",  stockAvailable: 3200, farmer: "Catmon"    },
    { id: 20, lat: 9.8700,  lng: 123.5400, type: "surplus", label: "Dalaguete Growers",    crop: "Sweet Potato",      qty: "950 kg",    stockAvailable: 950,  farmer: "Dalaguete" },
    // Water Stations ni sya ari 
    { id: 21, lat: 10.4000, lng: 123.8500, type: "water",   label: "Lahug Reservoir",      level: 74, status: "normal" },
    { id: 22, lat: 10.2800, lng: 123.8200, type: "water",   label: "Naga Dam",             level: 48, status: "low" },
    { id: 23, lat: 10.6500, lng: 123.9500, type: "water",   label: "Kotkot Dam",           level: 62, status: "normal" },
  ];
  
  export const farmers = [
    { id: 1,  name: "Pedro Batoy",         location: "Carmen, Cebu",    crops: ["Corn", "Vegetables"], hectares: 4.5,  status: "active",   lastHarvest: "2025-02-28", contact: "+63-917-111-2233" },
    { id: 2,  name: "Elena Villar",        location: "Badian, Cebu",    crops: ["Root Crops", "Fruits"], hectares: 3.2, status: "active",   lastHarvest: "2025-03-01", contact: "+63-917-222-3344" },
    { id: 3,  name: "Rodrigo Tuazon",      location: "Moalboal, Cebu",  crops: ["Fish", "Seaweed"],    hectares: 2.1,  status: "active",   lastHarvest: "2025-03-05", contact: "+63-917-333-4455" },
    { id: 4,  name: "Josefina Reyes",      location: "Sogod, Cebu",     crops: ["Vegetables", "Herbs"], hectares: 1.8, status: "active",   lastHarvest: "2025-03-02", contact: "+63-917-444-5566" },
    { id: 5,  name: "Antonio Cruz",        location: "Catmon, Cebu",    crops: ["Rice", "Coconut"],    hectares: 6.7,  status: "active",   lastHarvest: "2025-02-20", contact: "+63-917-555-6677" },
    { id: 6,  name: "Maria Espinosa",      location: "Dalaguete, Cebu", crops: ["Sweet Potato", "Corn"], hectares: 2.9, status: "active",  lastHarvest: "2025-03-04", contact: "+63-917-666-7788" },
    { id: 7,  name: "Roberto Lim",         location: "Toledo, Cebu",    crops: ["Vegetables"],         hectares: 1.5,  status: "inactive", lastHarvest: "2025-01-15", contact: "+63-917-777-8899" },
    { id: 8,  name: "Cristina Dela Torre", location: "Danao, Cebu",     crops: ["Fruits", "Vegetables"], hectares: 3.8, status: "active",  lastHarvest: "2025-03-03", contact: "+63-917-888-9900" },
  ];
  
  export const alerts = [
    { id: 1, type: "critical", title: "Severe Shortage — Toledo City",       message: "Rice stock depleted. Estimated 48hr shortage window. Immediate dispatch required.", time: "15 min ago",  region: "Toledo City",  acknowledged: false },
    { id: 2, type: "critical", title: "Water Level Critical — Naga Dam",     message: "Naga Dam at 48% capacity. Irrigation impact for 3 southern municipalities expected.", time: "1 hour ago",  region: "Naga City",    acknowledged: false },
    { id: 3, type: "high",     title: "Bogo City Vegetable Deficit",         message: "Vegetable supply down 62%. Prioritize redistribution from Carmen surplus pool.", time: "2 hours ago", region: "Bogo City",    acknowledged: true  },
    { id: 4, type: "high",     title: "Delayed Delivery — Danao Route",      message: "Truck #3 delayed due to road conditions. ETA extended by 4 hours.", time: "3 hours ago", region: "Danao City",   acknowledged: true  },
    { id: 5, type: "moderate", title: "Cebu City Market Price Spike",        message: "Vegetable prices up 18% vs. last week. Increased demand from urban centers.", time: "5 hours ago", region: "Cebu City",    acknowledged: true  },
    { id: 6, type: "low",      title: "Minglanilla Stock Update",            message: "Minor seasonal shortfall detected. Normal replenishment cycle expected.", time: "8 hours ago", region: "Minglanilla",  acknowledged: true  },
  ];
  
  export const recentActivity = [
    { id: 1, type: "match",    message: "Corn surplus from Carmen matched to Toledo City",      time: "12 min ago",  icon: "link" },
    { id: 2, type: "alert",    message: "Critical water level alert — Naga Dam at 48%",        time: "1 hour ago",  icon: "alert" },
    { id: 3, type: "delivery", message: "Sweet potato shipment en route to Alcoy",             time: "2 hours ago", icon: "truck" },
    { id: 4, type: "update",   message: "Priority scores updated for 5 southern municipalities", time: "3 hours ago", icon: "refresh" },
    { id: 5, type: "match",    message: "Northern Harvest Co. surplus matched to Bogo City",    time: "4 hours ago", icon: "plus" },
    { id: 6, type: "delivery", message: "Fish delivery arrived at Naga City community hub",    time: "5 hours ago", icon: "truck" },
    { id: 7, type: "alert",    message: "Shortage elevated to CRITICAL in Toledo City",        time: "6 hours ago", icon: "alert" },
  ];
  
  export const weeklyTrends = [
    { day: "Mon", surplus: 920,  demand: 1100, matched: 860  },
    { day: "Tue", surplus: 1050, demand: 980,  matched: 940  },
    { day: "Wed", surplus: 1320, demand: 1400, matched: 1200 },
    { day: "Thu", surplus: 980,  demand: 1050, matched: 950  },
    { day: "Fri", surplus: 1560, demand: 1380, matched: 1340 },
    { day: "Sat", surplus: 1820, demand: 1650, matched: 1580 },
    { day: "Sun", surplus: 1240, demand: 1100, matched: 1050 },
  ];
  
  export const categoryDistribution = [
    { name: "Grains",     value: 22, color: "#16a34a" },
    { name: "Vegetables", value: 18, color: "#2563eb" },
    { name: "Fish",       value: 14, color: "#0891b2" },
    { name: "Meat",       value: 16, color: "#dc2626" },
    { name: "Root Crops", value: 10, color: "#d97706" },
    { name: "Fruits",     value: 8,  color: "#7c3aed" },
    { name: "Dairy & Eggs",value: 7, color: "#f59e0b" },
    { name: "Cooking Oil", value: 3, color: "#6b7280" },
    { name: "Sugar & Salt",value: 2, color: "#94a3b8" },
  ];
  
  // All basic necessities (commodities) tracked in the system
  export const COMMODITIES = [
    // Grains & Staples
    "Rice", "Corn", "Bread & Wheat Products",
    // Vegetables
    "Leafy Vegetables", "Root Vegetables", "Onion & Garlic",
    // Meat
    "Pork", "Beef", "Chicken", "Processed Meat",
    // Fish & Seafood
    "Fresh Fish", "Dried Fish", "Seafood",
    // Dairy & Eggs
    "Eggs", "Fresh Milk", "Powdered Milk",
    // Fruits
    "Banana", "Mango", "Seasonal Fruits",
    // Root Crops
    "Sweet Potato", "Cassava", "Potato",
    // Cooking Essentials
    "Cooking Oil", "Sugar", "Salt", "Vinegar & Soy Sauce",
    // Legumes
    "Mongo Beans", "Peanuts",
  ];
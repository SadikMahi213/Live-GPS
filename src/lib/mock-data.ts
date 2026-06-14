import {
  type Vehicle,
  type User,
  type Partner,
  type Trip,
  type Notification,
  type GeoFence,
  type HeatmapPoint,
  type EarningsEntry,
  type SystemMetrics,
  type LatLng,
} from "./types";

// ============================================
// Mock Users
// ============================================

export const mockUser: User = {
  id: "user-001",
  name: "Alex Thompson",
  email: "alex@example.com",
  phone: "+1 (555) 123-4567",
  avatar: "AT",
  rating: 4.8,
  tripsCount: 127,
  joinedAt: "2024-03-15T10:30:00Z",
};

// ============================================
// Mock Partners
// ============================================

export const mockPartners: Partner[] = [
  {
    id: "partner-001",
    name: "Carlos Rivera",
    email: "carlos@example.com",
    phone: "+1 (555) 234-5678",
    avatar: "CR",
    rating: 4.9,
    status: "online",
    vehicle: {
      id: "veh-001",
      name: "Tesla Model 3",
      plate: "ABC-1234",
      type: "car",
      color: "#3B82F6",
      driverName: "Carlos Rivera",
      driverAvatar: "CR",
      rating: 4.9,
      phone: "+1 (555) 234-5678",
      position: { lat: 40.758, lng: -73.9855 },
      heading: 45,
      speed: 0,
      status: "online",
      lastUpdated: new Date().toISOString(),
      batteryLevel: 87,
    },
    earnings: {
      today: 245.5,
      week: 1820.0,
      month: 7200.0,
      total: 45200.0,
      trips: 1250,
    },
    tripsCount: 1250,
    joinedAt: "2024-01-10T08:00:00Z",
    onlineSince: "2024-01-10T08:00:00Z",
    todayTrips: 8,
    acceptanceRate: 96,
  },
  {
    id: "partner-002",
    name: "Sarah Kim",
    email: "sarah@example.com",
    phone: "+1 (555) 345-6789",
    avatar: "SK",
    rating: 4.7,
    status: "online",
    vehicle: {
      id: "veh-002",
      name: "Toyota Camry",
      plate: "XYZ-5678",
      type: "car",
      color: "#10B981",
      driverName: "Sarah Kim",
      driverAvatar: "SK",
      rating: 4.7,
      phone: "+1 (555) 345-6789",
      position: { lat: 40.7484, lng: -73.9857 },
      heading: 180,
      speed: 35,
      status: "online",
      lastUpdated: new Date().toISOString(),
      batteryLevel: 92,
    },
    earnings: {
      today: 189.0,
      week: 1450.0,
      month: 5800.0,
      total: 32100.0,
      trips: 890,
    },
    tripsCount: 890,
    joinedAt: "2024-02-20T09:00:00Z",
    onlineSince: "2024-02-20T09:00:00Z",
    todayTrips: 6,
    acceptanceRate: 94,
  },
  {
    id: "partner-003",
    name: "Mike Johnson",
    email: "mike@example.com",
    phone: "+1 (555) 456-7890",
    avatar: "MJ",
    rating: 4.5,
    status: "online",
    vehicle: {
      id: "veh-003",
      name: "Honda Activa",
      plate: "DEF-9012",
      type: "bike",
      color: "#F59E0B",
      driverName: "Mike Johnson",
      driverAvatar: "MJ",
      rating: 4.5,
      phone: "+1 (555) 456-7890",
      position: { lat: 40.73, lng: -73.995 },
      heading: 270,
      speed: 28,
      status: "online",
      lastUpdated: new Date().toISOString(),
      batteryLevel: 65,
    },
    earnings: {
      today: 78.0,
      week: 520.0,
      month: 2100.0,
      total: 12500.0,
      trips: 450,
    },
    tripsCount: 450,
    joinedAt: "2024-04-05T10:00:00Z",
    onlineSince: "2024-04-05T10:00:00Z",
    todayTrips: 4,
    acceptanceRate: 91,
  },
  {
    id: "partner-004",
    name: "Emily Chen",
    email: "emily@example.com",
    phone: "+1 (555) 567-8901",
    avatar: "EC",
    rating: 4.8,
    status: "busy",
    vehicle: {
      id: "veh-004",
      name: "Ford Transit",
      plate: "GHI-3456",
      type: "truck",
      color: "#8B5CF6",
      driverName: "Emily Chen",
      driverAvatar: "EC",
      rating: 4.8,
      phone: "+1 (555) 567-8901",
      position: { lat: 40.75, lng: -73.97 },
      heading: 90,
      speed: 42,
      status: "busy",
      lastUpdated: new Date().toISOString(),
      batteryLevel: 78,
    },
    earnings: {
      today: 320.0,
      week: 2100.0,
      month: 8500.0,
      total: 48000.0,
      trips: 780,
    },
    tripsCount: 780,
    joinedAt: "2024-01-15T07:00:00Z",
    onlineSince: "2024-01-15T07:00:00Z",
    todayTrips: 5,
    acceptanceRate: 98,
  },
  {
    id: "partner-005",
    name: "James Wilson",
    email: "james@example.com",
    phone: "+1 (555) 678-9012",
    avatar: "JW",
    rating: 4.6,
    status: "offline",
    vehicle: {
      id: "veh-005",
      name: "Bajaj Auto",
      plate: "JKL-7890",
      type: "auto",
      color: "#EF4444",
      driverName: "James Wilson",
      driverAvatar: "JW",
      rating: 4.6,
      phone: "+1 (555) 678-9012",
      position: { lat: 40.765, lng: -73.98 },
      heading: 0,
      speed: 0,
      status: "offline",
      lastUpdated: new Date().toISOString(),
      batteryLevel: 45,
    },
    earnings: {
      today: 0,
      week: 380.0,
      month: 1800.0,
      total: 8900.0,
      trips: 320,
    },
    tripsCount: 320,
    joinedAt: "2024-05-01T11:00:00Z",
    todayTrips: 0,
    acceptanceRate: 88,
  },
];

// ============================================
// Active vehicles for tracking
// ============================================

export const mockVehicles: Vehicle[] = mockPartners
  .filter((p) => p.status === "online" || p.status === "busy")
  .map((p) => p.vehicle);

// ============================================
// Mock Trips
// ============================================

export const mockTrips: Trip[] = [
  {
    id: "trip-001",
    userId: "user-001",
    partnerId: "partner-001",
    serviceType: "ride",
    status: "in_progress",
    pickup: { lat: 40.758, lng: -73.9855 },
    dropoff: { lat: 40.7484, lng: -73.9857 },
    pickupAddress: "350 5th Ave, New York, NY",
    dropoffAddress: "30 Rockefeller Plaza, New York, NY",
    fare: 24.5,
    distance: 3.2,
    duration: 12,
    startedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    route: generateRoute(
      { lat: 40.758, lng: -73.9855 },
      { lat: 40.7484, lng: -73.9857 },
      8
    ),
  },
  {
    id: "trip-002",
    userId: "user-002",
    partnerId: "partner-002",
    serviceType: "ride",
    status: "completed",
    pickup: { lat: 40.7484, lng: -73.9857 },
    dropoff: { lat: 40.73, lng: -73.995 },
    pickupAddress: "30 Rockefeller Plaza, New York, NY",
    dropoffAddress: "1 World Trade Center, New York, NY",
    fare: 18.75,
    distance: 2.8,
    duration: 15,
    startedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    rating: 5,
    route: generateRoute(
      { lat: 40.7484, lng: -73.9857 },
      { lat: 40.73, lng: -73.995 },
      6
    ),
  },
  {
    id: "trip-003",
    userId: "user-003",
    partnerId: "partner-003",
    serviceType: "delivery",
    status: "accepted",
    pickup: { lat: 40.73, lng: -73.995 },
    dropoff: { lat: 40.758, lng: -73.9855 },
    pickupAddress: "1 World Trade Center, New York, NY",
    dropoffAddress: "350 5th Ave, New York, NY",
    fare: 12.0,
    distance: 1.5,
    duration: 8,
    route: generateRoute(
      { lat: 40.73, lng: -73.995 },
      { lat: 40.758, lng: -73.9855 },
      4
    ),
  },
  {
    id: "trip-004",
    userId: "user-001",
    partnerId: "partner-004",
    serviceType: "parcel",
    status: "completed",
    pickup: { lat: 40.75, lng: -73.97 },
    dropoff: { lat: 40.765, lng: -73.98 },
    pickupAddress: "Madison Square Garden, New York, NY",
    dropoffAddress: "Central Park, New York, NY",
    fare: 15.5,
    distance: 2.1,
    duration: 10,
    startedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    rating: 4,
    route: generateRoute(
      { lat: 40.75, lng: -73.97 },
      { lat: 40.765, lng: -73.98 },
      5
    ),
  },
];

// ============================================
// Mock GeoFences
// ============================================

export const mockGeoFences: GeoFence[] = [
  {
    id: "fence-001",
    name: "Times Square Zone",
    center: { lat: 40.758, lng: -73.9855 },
    radius: 500,
    color: "#3B82F6",
  },
  {
    id: "fence-002",
    name: "Financial District",
    center: { lat: 40.7074, lng: -74.0113 },
    radius: 400,
    color: "#10B981",
  },
  {
    id: "fence-003",
    name: "Central Park",
    center: { lat: 40.7829, lng: -73.9654 },
    radius: 800,
    color: "#F59E0B",
  },
];

// ============================================
// Mock Heatmap Data
// ============================================

export const mockHeatmapPoints: HeatmapPoint[] = Array.from(
  { length: 50 },
  () => ({
    lat: 40.73 + Math.random() * 0.05,
    lng: -74.0 + Math.random() * 0.03,
    intensity: Math.random(),
  })
);

// ============================================
// Mock Earnings Data (for charts)
// ============================================

export const mockWeeklyEarnings: EarningsEntry[] = Array.from(
  { length: 7 },
  (_, i) => ({
    date: new Date(
      Date.now() - (6 - i) * 24 * 60 * 60 * 1000
    ).toISOString(),
    amount: Math.round(150 + Math.random() * 250),
    trips: Math.round(3 + Math.random() * 8),
  })
);

export const mockMonthlyEarnings: EarningsEntry[] = Array.from(
  { length: 30 },
  (_, i) => ({
    date: new Date(
      Date.now() - (29 - i) * 24 * 60 * 60 * 1000
    ).toISOString(),
    amount: Math.round(100 + Math.random() * 350),
    trips: Math.round(2 + Math.random() * 10),
  })
);

// ============================================
// Mock Notifications
// ============================================

export const mockNotifications: Notification[] = [
  {
    id: "notif-001",
    type: "success",
    title: "Trip Completed",
    message: "Trip #TRIP-0042 has been completed successfully.",
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    id: "notif-002",
    type: "info",
    title: "New Partner Onboarded",
    message: "David Martinez has joined the platform.",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    read: false,
  },
  {
    id: "notif-003",
    type: "warning",
    title: "High Demand Area",
    message: "Times Square area showing 3x demand surge.",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    read: true,
  },
  {
    id: "notif-004",
    type: "error",
    title: "Payment Failed",
    message: "Transaction #PAY-8891 failed. Retrying...",
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    read: true,
  },
  {
    id: "notif-005",
    type: "info",
    title: "System Update",
    message: "System v2.4.1 deployed successfully.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: true,
  },
];

// ============================================
// System Metrics
// ============================================

export const mockSystemMetrics: SystemMetrics = {
  activeTrips: 42,
  onlinePartners: 156,
  waitingUsers: 8,
  avgResponseTime: 2.4,
  serverUptime: 86400 * 14, // 14 days
  redisConnected: true,
  webSocketConnections: 2034,
  apiRequestsToday: 284521,
  cpuUsage: 34,
  memoryUsage: 62,
};

// ============================================
// Service Types
// ============================================

export const serviceTypes = [
  {
    id: "ride" as const,
    name: "Ride",
    description: "Go anywhere, anytime",
    icon: "Car",
    price: "$2.50 base",
    eta: "3 min",
    color: "#3B82F6",
  },
  {
    id: "delivery" as const,
    name: "Delivery",
    description: "Food & packages delivered",
    icon: "Package",
    price: "$5.00 base",
    eta: "15 min",
    color: "#10B981",
  },
  {
    id: "parcel" as const,
    name: "Parcel",
    description: "Send items across town",
    icon: "Box",
    price: "$8.00 base",
    eta: "30 min",
    color: "#F59E0B",
  },
  {
    id: "rental" as const,
    name: "Rental",
    description: "Hourly vehicle rental",
    icon: "Clock",
    price: "$15/hr",
    eta: "10 min",
    color: "#8B5CF6",
  },
];

// ============================================
// Navigation Points for Simulation
// ============================================

const NYC_LANDMARKS: LatLng[] = [
  { lat: 40.758, lng: -73.9855 }, // Times Square
  { lat: 40.7484, lng: -73.9857 }, // Empire State Building
  { lat: 40.7614, lng: -73.9776 }, // Central Park South
  { lat: 40.7527, lng: -73.9772 }, // 5th Ave
  { lat: 40.73, lng: -73.995 }, // Greenwich Village
  { lat: 40.7074, lng: -74.0113 }, // Wall Street
  { lat: 40.7589, lng: -73.9694 }, // Metropolitan Museum
  { lat: 40.7794, lng: -73.9632 }, // Central Park North
  { lat: 40.75, lng: -73.97 }, // Madison Square
  { lat: 40.765, lng: -73.98 }, // Lincoln Center
  { lat: 40.7282, lng: -73.7949 }, // LaGuardia Airport
  { lat: 40.6413, lng: -73.7781 }, // JFK Airport
];

export function getRandomLandmark(): LatLng {
  return NYC_LANDMARKS[Math.floor(Math.random() * NYC_LANDMARKS.length)];
}

export function generateRoute(
  start: LatLng,
  end: LatLng,
  numPoints: number = 10
): LatLng[] {
  const points: LatLng[] = [];
  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints;
    // Add some noise to simulate real roads
    const jitter = t > 0 && t < 1 ? (Math.random() - 0.5) * 0.002 : 0;
    points.push({
      lat: start.lat + (end.lat - start.lat) * t + jitter,
      lng: start.lng + (end.lng - start.lng) * t + jitter,
    });
  }
  return points;
}

export function getMovingPositions(count: number): LatLng[] {
  return Array.from({ length: count }, () => ({
    lat: 40.73 + Math.random() * 0.05,
    lng: -74.0 + Math.random() * 0.03,
  }));
}

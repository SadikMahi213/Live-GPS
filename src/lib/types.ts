// ============================================
// Core Domain Types
// ============================================

export interface LatLng {
  lat: number;
  lng: number;
}

export type ServiceType = "ride" | "delivery" | "parcel" | "rental";

export type TripStatus =
  | "requesting"
  | "searching"
  | "accepted"
  | "arriving"
  | "in_progress"
  | "completed"
  | "cancelled";

export type PartnerStatus = "online" | "offline" | "busy";

export type VehicleType = "car" | "bike" | "auto" | "truck";

export interface Vehicle {
  id: string;
  name: string;
  plate: string;
  type: VehicleType;
  color: string;
  driverName: string;
  driverAvatar: string;
  rating: number;
  phone: string;
  position: LatLng;
  heading: number;
  speed: number;
  status: PartnerStatus;
  lastUpdated: string;
  batteryLevel: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  rating: number;
  tripsCount: number;
  joinedAt: string;
}

export interface Partner {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  rating: number;
  status: PartnerStatus;
  vehicle: Vehicle;
  earnings: Earnings;
  tripsCount: number;
  joinedAt: string;
  onlineSince?: string;
  todayTrips: number;
  acceptanceRate: number;
}

export interface Trip {
  id: string;
  userId: string;
  partnerId?: string;
  serviceType: ServiceType;
  status: TripStatus;
  pickup: LatLng;
  dropoff: LatLng;
  pickupAddress: string;
  dropoffAddress: string;
  fare: number;
  distance: number; // km
  duration: number; // minutes
  startedAt?: string;
  completedAt?: string;
  rating?: number;
  route: LatLng[];
}

export interface Earnings {
  today: number;
  week: number;
  month: number;
  total: number;
  trips: number;
}

export interface EarningsEntry {
  date: string;
  amount: number;
  trips: number;
}

export interface Notification {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface SystemMetrics {
  activeTrips: number;
  onlinePartners: number;
  waitingUsers: number;
  avgResponseTime: number; // seconds
  serverUptime: number; // seconds
  redisConnected: boolean;
  webSocketConnections: number;
  apiRequestsToday: number;
  cpuUsage: number;
  memoryUsage: number;
}

export interface GeoFence {
  id: string;
  name: string;
  center: LatLng;
  radius: number; // meters
  color: string;
}

export interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number;
}

export interface RouteInfo {
  distance: number;
  duration: number;
  polyline: LatLng[];
}

// Presentation mode step
export type DemoStep =
  | "idle"
  | "user_booking"
  | "partner_receives"
  | "partner_accepts"
  | "vehicle_moving"
  | "eta_changing"
  | "trip_completes"
  | "payment_success"
  | "admin_update";

export interface DemoState {
  isPlaying: boolean;
  currentStep: DemoStep;
  stepProgress: number; // 0-100
  speed: number; // 1x, 2x, etc.
}

"use client";

import { create } from "zustand";
import type {
  User,
  Partner,
  Trip,
  Notification,
  ServiceType,
  TripStatus,
  DemoState,
  DemoStep,
  LatLng,
} from "@/lib/types";
import {
  mockUser,
  mockPartners,
  mockTrips,
  mockNotifications,
  getRandomLandmark,
  generateRoute,
  serviceTypes,
} from "@/lib/mock-data";
import { generateId, randomInRange } from "@/lib/utils";

interface AppState {
  // Theme
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;

  // Auth
  isAuthenticated: boolean;
  currentUser: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string) => Promise<boolean>;
  logout: () => void;

  // User Flow
  selectedService: ServiceType | null;
  setSelectedService: (service: ServiceType | null) => void;
  currentTrip: Trip | null;
  tripStatus: TripStatus;
  setTripStatus: (status: TripStatus) => void;
  requestTrip: (pickup: LatLng, dropoff: LatLng) => void;
  cancelTrip: () => void;
  completeTrip: () => void;
  rateTrip: (rating: number) => void;

  // Partner Flow
  partnerMode: boolean;
  setPartnerMode: (mode: boolean) => void;
  currentPartner: Partner | null;
  partnerOnline: boolean;
  setPartnerOnline: (online: boolean) => void;
  acceptTrip: () => void;
  rejectTrip: () => void;

  // ETA
  eta: number;
  setEta: (eta: number) => void;

  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "id" | "timestamp">) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
  unreadCount: () => number;

  // Demo / Presentation
  demoState: DemoState;
  startDemo: () => void;
  stopDemo: () => void;
  setDemoStep: (step: DemoStep) => void;
  setDemoProgress: (progress: number) => void;

  // Vehicles for tracking map
  vehicles: any[];
  updateVehiclePosition: (
    vehicleId: string,
    position: LatLng,
    heading: number,
    speed: number
  ) => void;

  // Admin
  adminPage: string;
  setAdminPage: (page: string) => void;

  // UI State
  showArchitectureModal: boolean;
  setShowArchitectureModal: (show: boolean) => void;
  showApiFlow: boolean;
  setShowApiFlow: (show: boolean) => void;
  showSystemHealth: boolean;
  setShowSystemHealth: (show: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Theme
  theme: "light",
  setTheme: (theme) => set({ theme }),

  // Auth
  isAuthenticated: false,
  currentUser: null,
  login: async (_email, _password) => {
    await new Promise((r) => setTimeout(r, 1000));
    set({ isAuthenticated: true, currentUser: mockUser });
    return true;
  },
  register: async (name, _email, _phone) => {
    await new Promise((r) => setTimeout(r, 1000));
    set({
      isAuthenticated: true,
      currentUser: { ...mockUser, name },
    });
    return true;
  },
  logout: () =>
    set({
      isAuthenticated: false,
      currentUser: null,
      currentTrip: null,
      tripStatus: "requesting",
      selectedService: null,
    }),

  // User Flow
  selectedService: null,
  setSelectedService: (service) => set({ selectedService: service }),
  currentTrip: null,
  tripStatus: "requesting",
  setTripStatus: (status) => set({ tripStatus: status }),
  requestTrip: (pickup, dropoff) => {
    const trip: Trip = {
      id: `trip-${generateId()}`,
      userId: get().currentUser?.id || "user-001",
      serviceType: get().selectedService || "ride",
      status: "searching",
      pickup,
      dropoff,
      pickupAddress: "Current Location",
      dropoffAddress: "Destination",
      fare: Math.round(randomInRange(8, 45) * 100) / 100,
      distance: randomInRange(1, 15),
      duration: Math.round(randomInRange(5, 30)),
      route: generateRoute(pickup, dropoff, 10),
    };
    set({ currentTrip: trip, tripStatus: "searching" });

    // Simulate partner finding
    setTimeout(() => {
      const state = get();
      if (state.currentTrip?.status === "searching") {
        set({
          tripStatus: "accepted",
          currentTrip: {
            ...state.currentTrip!,
            status: "accepted",
            partnerId: "partner-001",
          },
        });

        // Simulate vehicle arriving
        setTimeout(() => {
          const s = get();
          if (s.currentTrip?.status === "accepted") {
            set({ tripStatus: "arriving" });
            set({ eta: 3 });

            // Simulate in progress
            setTimeout(() => {
              const s2 = get();
              if (
                s2.currentTrip?.status === "arriving" ||
                s2.currentTrip?.status === "accepted"
              ) {
                set({
                  tripStatus: "in_progress",
                  currentTrip: {
                    ...s2.currentTrip!,
                    status: "in_progress",
                    startedAt: new Date().toISOString(),
                  },
                });
                set({ eta: 12 });
              }
            }, 4000);
          }
        }, 3000);
      }
    }, 3000);
  },
  cancelTrip: () =>
    set({
      currentTrip: null,
      tripStatus: "requesting",
      selectedService: null,
    }),
  completeTrip: () => {
    const state = get();
    if (state.currentTrip) {
      set({
        tripStatus: "completed",
        currentTrip: {
          ...state.currentTrip,
          status: "completed",
          completedAt: new Date().toISOString(),
        },
      });
    }
  },
  rateTrip: (rating) => {
    const state = get();
    if (state.currentTrip) {
      set({
        currentTrip: null,
        tripStatus: "requesting",
        selectedService: null,
      });
    }
  },

  // Partner Flow
  partnerMode: false,
  setPartnerMode: (mode) => set({ partnerMode: mode }),
  currentPartner: mockPartners[0],
  partnerOnline: false,
  setPartnerOnline: (online) => {
    const partner = get().currentPartner;
    if (partner) {
      set({
        partnerOnline: online,
        currentPartner: {
          ...partner,
          status: online ? "online" : "offline",
          vehicle: {
            ...partner.vehicle,
            status: online ? "online" : "offline",
          },
        },
      });

      // Simulate incoming request
      if (online) {
        setTimeout(() => {
          const state = get();
          if (state.partnerOnline) {
            set({
              tripStatus: "requesting",
              currentTrip: {
                id: `trip-${generateId()}`,
                userId: "user-002",
                serviceType: "ride",
                status: "requesting",
                pickup: { lat: 40.758, lng: -73.9855 },
                dropoff: { lat: 40.7484, lng: -73.9857 },
                pickupAddress: "350 5th Ave, New York, NY",
                dropoffAddress: "30 Rockefeller Plaza, New York, NY",
                fare: 24.5,
                distance: 3.2,
                duration: 12,
                route: generateRoute(
                  { lat: 40.758, lng: -73.9855 },
                  { lat: 40.7484, lng: -73.9857 },
                  10
                ),
              },
            });
          }
        }, 5000);
      }
    }
  },
  acceptTrip: () => {
    const state = get();
    if (state.currentTrip && state.currentPartner) {
      set({
        tripStatus: "accepted",
        currentTrip: { ...state.currentTrip, status: "accepted" },
        currentPartner: {
          ...state.currentPartner,
          status: "busy",
          vehicle: {
            ...state.currentPartner.vehicle,
            status: "busy",
          },
        },
      });
    }
  },
  rejectTrip: () => {
    set({ currentTrip: null, tripStatus: "requesting" });
  },

  // ETA
  eta: 0,
  setEta: (eta) => set({ eta }),

  // Notifications
  notifications: mockNotifications,
  addNotification: (notification) => {
    const newNotif = {
      ...notification,
      id: `notif-${generateId()}`,
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      notifications: [newNotif, ...state.notifications],
    }));
  },
  markNotificationRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },
  clearNotifications: () => set({ notifications: [] }),
  unreadCount: () =>
    get().notifications.filter((n) => !n.read).length,

  // Demo
  demoState: {
    isPlaying: false,
    currentStep: "idle",
    stepProgress: 0,
    speed: 1,
  },
  startDemo: () => {
    set({
      demoState: {
        isPlaying: true,
        currentStep: "user_booking",
        stepProgress: 0,
        speed: 1,
      },
    });

    const steps: { step: DemoStep; delay: number }[] = [
      { step: "partner_receives", delay: 3000 },
      { step: "partner_accepts", delay: 6000 },
      { step: "vehicle_moving", delay: 9000 },
      { step: "eta_changing", delay: 15000 },
      { step: "trip_completes", delay: 28000 },
      { step: "payment_success", delay: 30000 },
      { step: "admin_update", delay: 32000 },
      { step: "admin_update", delay: 34000 }, // will be finalized
    ];

    let stepIndex = 0;
    const runStep = () => {
      if (stepIndex >= steps.length) {
        set({ demoState: { isPlaying: false, currentStep: "idle", stepProgress: 0, speed: 1 } });
        return;
      }
      const { step, delay } = steps[stepIndex];
      const state = get();
      if (!state.demoState.isPlaying) return;

      set((s) => ({
        demoState: {
          ...s.demoState,
          currentStep: step,
        },
      }));

      // Animate progress
      let progress = 0;
      const progressInterval = setInterval(() => {
        progress += 100 / (delay / 100);
        if (progress >= 100) {
          clearInterval(progressInterval);
          set((s) => ({
            demoState: { ...s.demoState, stepProgress: 100 },
          }));
          stepIndex++;
          setTimeout(runStep, 500);
        } else {
          set((s) => ({
            demoState: { ...s.demoState, stepProgress: progress },
          }));
        }
      }, 100);
    };

    setTimeout(runStep, 2000);
  },
  stopDemo: () =>
    set({
      demoState: {
        isPlaying: false,
        currentStep: "idle",
        stepProgress: 0,
        speed: 1,
      },
    }),
  setDemoStep: (step) =>
    set((state) => ({
      demoState: { ...state.demoState, currentStep: step },
    })),
  setDemoProgress: (progress) =>
    set((state) => ({
      demoState: { ...state.demoState, stepProgress: progress },
    })),

  // Vehicles
  vehicles: [],
  updateVehiclePosition: (vehicleId, position, heading, speed) => {
    set((state) => {
      const existing = state.vehicles.find(
        (v: any) => v.id === vehicleId
      );
      if (existing) {
        return {
          vehicles: state.vehicles.map((v: any) =>
            v.id === vehicleId
              ? {
                  ...v,
                  position,
                  heading,
                  speed,
                  lastUpdated: new Date().toISOString(),
                }
              : v
          ),
        };
      }
      return {
        vehicles: [
          ...state.vehicles,
          { id: vehicleId, position, heading, speed, lastUpdated: new Date().toISOString() },
        ],
      };
    });
  },

  // Admin
  adminPage: "overview",
  setAdminPage: (page) => set({ adminPage: page }),

  // UI State
  showArchitectureModal: false,
  setShowArchitectureModal: (show) => set({ showArchitectureModal: show }),
  showApiFlow: false,
  setShowApiFlow: (show) => set({ showApiFlow: show }),
  showSystemHealth: false,
  setShowSystemHealth: (show) => set({ showSystemHealth: show }),
}));

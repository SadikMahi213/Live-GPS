"use client";

import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { Navigation, Satellite, Map as MapIcon } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { mockVehicles, mockGeoFences, mockTrips } from "@/lib/mock-data";
import { getMockSocket } from "@/lib/socket-simulation";
import { cn, formatTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const MapViewInner = dynamic(() => import("./map-view-inner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="text-center">
        <Navigation className="mx-auto h-8 w-8 animate-pulse text-primary" />
        <p className="mt-2 text-sm text-gray-400">Loading map...</p>
      </div>
    </div>
  ),
});

interface TripRoute {
  id: string;
  positions: [number, number][];
  color: string;
  status: string;
  fare: number;
  distance: number;
  duration: number;
  pickupAddress: string;
  dropoffAddress: string;
  serviceType: string;
}

interface MapViewProps {
  showGeofences?: boolean;
  showVehicles?: boolean;
  followVehicleId?: string | null;
  height?: string;
  interactive?: boolean;
  vehicles?: Vehicle[];
  onVehicleClick?: (vehicle: Vehicle) => void;
  tripRoutes?: TripRoute[];
}

export function MapView({
  showGeofences = true,
  showVehicles = true,
  followVehicleId = null,
  height = "h-full",
  interactive = true,
  vehicles: externalVehicles,
  onVehicleClick,
}: MapViewProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(
    externalVehicles || mockVehicles
  );
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(
    followVehicleId
  );
  const [currentTime, setCurrentTime] = useState(new Date());
  const [tileMode, setTileMode] = useState<"map" | "satellite">("map");

  // Update clock
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 10000);
    return () => clearInterval(interval);
  }, []);

  // Update vehicles from external prop
  useEffect(() => {
    if (externalVehicles) {
      setVehicles(externalVehicles);
    }
  }, [externalVehicles]);

  // Follow a specific vehicle if requested
  useEffect(() => {
    if (followVehicleId) {
      setSelectedVehicleId(followVehicleId);
    }
  }, [followVehicleId]);

  // Socket simulation for live position updates
  useEffect(() => {
    const socket = getMockSocket();
    socket.startPositionUpdates();

    const handler = (data: any) => {
      setVehicles((prev) =>
        prev.map((v) =>
          v.id === data.vehicleId
            ? {
                ...v,
                position: data.position,
                heading: data.heading,
                speed: data.speed,
                lastUpdated: data.timestamp,
              }
            : v
        )
      );
    };

    socket.on("vehicle:position_update", handler);

    return () => {
      socket.off("vehicle:position_update", handler);
    };
  }, []);

  // Handle vehicle click
  const handleVehicleClick = useCallback(
    (vehicle: Vehicle) => {
      setSelectedVehicleId(
        selectedVehicleId === vehicle.id ? null : vehicle.id
      );
      onVehicleClick?.(vehicle);
    },
    [selectedVehicleId, onVehicleClick]
  );

  // Compute the followed vehicle's position for MapFlyTo
  const followedVehicle = followVehicleId
    ? vehicles.find((v) => v.id === followVehicleId)
    : null;
  const followPosition: [number, number] | null = followedVehicle
    ? [followedVehicle.position.lat, followedVehicle.position.lng]
    : null;

  // Filter vehicles for display
  const displayVehicles = showVehicles ? vehicles : [];

  // Count online vehicles
  const onlineCount = vehicles.filter(
    (v) => v.status === "online" || v.status === "busy"
  ).length;

  // Build trip routes from mockTrips
  const tripRoutes: TripRoute[] = mockTrips
    .filter((t) => t.route && t.route.length > 1)
    .map((t) => ({
      id: t.id,
      positions: t.route.map((p) => [p.lat, p.lng] as [number, number]),
      color:
        t.status === "in_progress"
          ? "#3B82F6"
          : t.status === "completed"
          ? "#10B981"
          : t.status === "accepted"
          ? "#F59E0B"
          : "#6B7280",
      status: t.status,
      fare: t.fare,
      distance: t.distance,
      duration: t.duration,
      pickupAddress: t.pickupAddress,
      dropoffAddress: t.dropoffAddress,
      serviceType: t.serviceType,
    }));

  return (
    <div className={cn("relative overflow-hidden rounded-2xl", height)}>
      <MapViewInner
        vehicles={displayVehicles}
        geofences={showGeofences ? mockGeoFences : []}
        showGeofences={showGeofences}
        interactive={interactive}
        selectedVehicleId={selectedVehicleId}
        followPosition={followPosition}
        onVehicleClick={handleVehicleClick}
        tripRoutes={tripRoutes}
        tileMode={tileMode}
      />

      {/* Top Controls */}
      <div className="absolute top-3 left-3 right-3 z-[1000] flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <Badge
            variant="success"
            className="flex items-center gap-1.5 shadow-lg"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </Badge>
          <Badge variant="secondary" className="text-xs shadow-lg">
            {onlineCount} vehicles
          </Badge>
        </div>
        <div className="pointer-events-auto">
          <button
            onClick={() =>
              setTileMode(tileMode === "map" ? "satellite" : "map")
            }
            className="flex items-center gap-1.5 rounded-xl bg-white/90 px-3 py-2 shadow-lg backdrop-blur-sm transition-all hover:bg-white dark:bg-gray-900/90 dark:hover:bg-gray-900"
            title={
              tileMode === "map"
                ? "Switch to Satellite"
                : "Switch to Map"
            }
          >
            {tileMode === "map" ? (
              <Satellite className="h-3.5 w-3.5 text-primary" />
            ) : (
              <MapIcon className="h-3.5 w-3.5 text-primary" />
            )}
            <span className="text-[11px] font-medium">
              {tileMode === "map" ? "Satellite" : "Map"}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-4 left-4 z-[1000] pointer-events-none">
        <div className="rounded-xl bg-black/60 backdrop-blur-sm px-3 py-2 text-white shadow-lg">
          <p className="text-[10px] opacity-80">
            Updated: {formatTime(currentTime)}
          </p>
          <p className="text-[10px] opacity-60">
            NYC • {tileMode === "satellite" ? "Satellite" : "OpenStreetMap"}
          </p>
        </div>
      </div>
    </div>
  );
}

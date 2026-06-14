"use client";

import React, { useEffect, useRef, useMemo } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  Polyline,
  Tooltip,
  useMap,
} from "react-leaflet";
import type { Vehicle, GeoFence } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { useAppStore } from "@/store/app-store";

// ============================================
// Vehicle divIcon Factory
// ============================================

const statusColors: Record<string, string> = {
  online: "#10B981",
  busy: "#F59E0B",
  offline: "#6B7280",
};

function createVehicleIcon(vehicle: Vehicle, isSelected: boolean): L.DivIcon {
  const color = statusColors[vehicle.status] || "#6B7280";
  const size = isSelected ? 44 : 36;
  const arrowSize = isSelected ? 20 : 16;
  const ringWidth = isSelected ? 3 : 0;

  const html = `
    <div style="
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: ${size}px;
      height: ${size}px;
    ">
      ${
        vehicle.speed > 0
          ? `<div style="
        position: absolute;
        top: -18px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0,0,0,0.75);
        color: white;
        font-size: 9px;
        padding: 1px 5px;
        border-radius: 4px;
        white-space: nowrap;
        font-family: monospace;
      ">${Math.round(vehicle.speed)} km/h</div>`
          : ""
      }
      <div style="
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${size - ringWidth * 2}px;
        height: ${size - ringWidth * 2}px;
        border-radius: 50%;
        background: ${color};
        box-shadow: 0 2px 8px rgba(0,0,0,0.3)${isSelected ? `, 0 0 0 ${ringWidth}px rgba(255,255,255,0.3)` : ""};
        transition: all 0.3s ease;
        cursor: pointer;
      ">
        <svg
          width="${arrowSize}"
          height="${arrowSize}"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="transform: rotate(${vehicle.heading}deg); transition: transform 0.5s ease;"
        >
          <polygon points="12 2 19 12 12 10 5 12 12 2" />
          <line x1="12" y1="22" x2="12" y2="10" />
        </svg>
      </div>
      <div style="
        position: absolute;
        bottom: -4px;
        right: -4px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: ${vehicle.batteryLevel > 50 ? "#10B981" : vehicle.batteryLevel > 20 ? "#F59E0B" : "#EF4444"};
        border: 2px solid white;
        box-shadow: 0 1px 3px rgba(0,0,0,0.3);
      "></div>
    </div>
  `;

  return L.divIcon({
    className: "vehicle-marker",
    html,
    iconSize: [size + 10, size + 24],
    iconAnchor: [(size + 10) / 2, (size + 24) / 2],
    popupAnchor: [0, -(size + 24) / 2],
  });
}

// ============================================
// Map Controls Component
// ============================================

function MapControls() {
  const map = useMap();

  const zoomIn = () => map.zoomIn();
  const zoomOut = () => map.zoomOut();
  const resetView = () => map.setView([40.7484, -73.9857], 13);

  return (
    <div className="absolute bottom-4 right-4 z-[1000] flex flex-col gap-1.5">
      <button
        onClick={zoomIn}
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 shadow-lg hover:bg-white transition-colors backdrop-blur-sm dark:bg-gray-900/90 dark:hover:bg-gray-900"
        aria-label="Zoom in"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
      <button
        onClick={zoomOut}
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 shadow-lg hover:bg-white transition-colors backdrop-blur-sm dark:bg-gray-900/90 dark:hover:bg-gray-900"
        aria-label="Zoom out"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
      <button
        onClick={resetView}
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 shadow-lg hover:bg-white transition-colors backdrop-blur-sm dark:bg-gray-900/90 dark:hover:bg-gray-900"
        aria-label="Reset view"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="12" x2="15" y2="15" />
        </svg>
      </button>
    </div>
  );
}

// ============================================
// Vehicle Popup Content
// ============================================

function VehiclePopupContent({ vehicle }: { vehicle: Vehicle }) {
  return (
    <div className="min-w-[160px] p-1">
      <div className="flex items-center gap-2 mb-2">
        <Avatar fallback={vehicle.driverName} size="sm" status={vehicle.status} />
        <div className="min-w-0">
          <p className="text-xs font-medium truncate">{vehicle.driverName}</p>
          <p className="text-[10px] text-gray-500">{vehicle.name}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px]">
        <span className="text-gray-500">Speed</span>
        <span className="text-right font-medium">{Math.round(vehicle.speed)} km/h</span>
        <span className="text-gray-500">Battery</span>
        <span className="text-right font-medium">{vehicle.batteryLevel}%</span>
        <span className="text-gray-500">Plate</span>
        <span className="text-right font-medium">{vehicle.plate}</span>
        <span className="text-gray-500">Status</span>
        <span className="text-right">
          <Badge
            variant={vehicle.status === "online" ? "success" : vehicle.status === "busy" ? "warning" : "secondary"}
            className="text-[8px] px-1 py-0"
          >
            {vehicle.status}
          </Badge>
        </span>
        <span className="text-gray-500">Rating</span>
        <span className="text-right font-medium">★ {vehicle.rating}</span>
      </div>
    </div>
  );
}

// ============================================
// Vehicle Marker with smooth position updates
// ============================================

function VehicleMarker({
  vehicle,
  isSelected,
  onClick,
}: {
  vehicle: Vehicle;
  isSelected: boolean;
  onClick?: (vehicle: Vehicle) => void;
}) {
  const markerRef = useRef<L.Marker>(null);
  const icon = useMemo(() => createVehicleIcon(vehicle, isSelected), [vehicle, isSelected]);

  // Smoothly animate position changes
  useEffect(() => {
    if (markerRef.current) {
      markerRef.current.setLatLng([vehicle.position.lat, vehicle.position.lng]);
    }
  }, [vehicle.position.lat, vehicle.position.lng]);

  return (
    <Marker
      ref={markerRef}
      position={[vehicle.position.lat, vehicle.position.lng]}
      icon={icon}
      keyboard={false}
      eventHandlers={{
        click: () => onClick?.(vehicle),
      }}
    >
      <Popup closeButton={false} className="vehicle-popup">
        <VehiclePopupContent vehicle={vehicle} />
      </Popup>
    </Marker>
  );
}

// ============================================
// Tile Layer Switcher (theme + tile mode aware)
// ============================================

type TileMode = "map" | "satellite";

function TileLayerSwitcher({ tileMode }: { tileMode: TileMode }) {
  const theme = useAppStore((s) => s.theme);

  if (tileMode === "satellite") {
    return (
      <TileLayer
        attribution='&copy; <a href="https://www.esri.com/">Esri</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
      />
    );
  }

  return theme === "dark" ? (
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
      url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    />
  ) : (
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
      url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
    />
  );
}

// ============================================
// Map Fly-To for following a vehicle
// ============================================

function MapFlyTo({ position }: { position: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 15, { duration: 1.5 });
    }
  }, [map, position]);
  return null;
}

// ============================================
// Custom Pane for Route Polylines
// ============================================

function RoutesPane() {
  const map = useMap();
  useEffect(() => {
    map.createPane("routes");
    const pane = map.getPane("routes")!;
    pane.style.pointerEvents = "auto";
    pane.style.zIndex = "400";
  }, [map]);
  return null;
}

// ============================================
// Main Inner Map Component
// ============================================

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

interface MapViewInnerProps {
  vehicles: Vehicle[];
  geofences: GeoFence[];
  showGeofences: boolean;
  interactive: boolean;
  selectedVehicleId: string | null;
  followPosition: [number, number] | null;
  onVehicleClick?: (vehicle: Vehicle) => void;
  tripRoutes?: TripRoute[];
  tileMode?: TileMode;
}

export default function MapViewInner({
  vehicles,
  geofences,
  showGeofences,
  interactive,
  selectedVehicleId,
  followPosition,
  onVehicleClick,
  tripRoutes = [],
  tileMode = "map",
}: MapViewInnerProps) {
  const defaultCenter: [number, number] = [40.7484, -73.9857];

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={defaultCenter}
        zoom={13}
        className="h-full w-full rounded-2xl"
        zoomControl={false}
        attributionControl={true}
        dragging={interactive}
        scrollWheelZoom={interactive}
        doubleClickZoom={interactive}
        touchZoom={interactive}
        keyboard={interactive}
        style={{ zIndex: 1 }}
      >
        <TileLayerSwitcher tileMode={tileMode} />
        <MapFlyTo position={followPosition} />
        <RoutesPane />

        {/* Trip Route Polylines (in custom routes pane) with hover tooltips */}
        {tripRoutes.map((route) => (
          <Polyline
            key={route.id}
            pane="routes"
            positions={route.positions}
            pathOptions={{
              color: route.color,
              weight: 4,
              opacity: 0.7,
              dashArray: route.status === "in_progress" ? "10 6" : undefined,
              lineCap: "round",
              lineJoin: "round",
            }}
            eventHandlers={{
              mouseover: (e) => {
                e.target.setStyle({ weight: 5, opacity: 1 });
              },
              mouseout: (e) => {
                e.target.setStyle({ weight: 4, opacity: 0.7 });
              },
            }}
          >
            <Tooltip
              direction="top"
              offset={[0, -10]}
              opacity={1}
              permanent={false}
              className="route-tooltip"
            >
              <div className="min-w-[180px] p-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold capitalize">
                    {route.serviceType} Trip
                  </span>
                  <span
                    className="inline-flex items-center rounded-full px-1.5 py-0.5 text-[9px] font-medium capitalize"
                    style={{
                      backgroundColor: route.color + "20",
                      color: route.color,
                    }}
                  >
                    {route.status.replace("_", " ")}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[10px]">
                  <span className="text-gray-500">Fare</span>
                  <span className="text-right font-semibold">${route.fare.toFixed(2)}</span>
                  <span className="text-gray-500">Distance</span>
                  <span className="text-right font-medium">{route.distance} km</span>
                  <span className="text-gray-500">Duration</span>
                  <span className="text-right font-medium">{route.duration} min</span>
                </div>
                <div className="mt-2 pt-1.5 border-t border-gray-200 dark:border-gray-700 space-y-0.5">
                  <div className="flex items-center gap-1 text-[9px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-gray-500 truncate">{route.pickupAddress}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[9px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0" />
                    <span className="text-gray-500 truncate">{route.dropoffAddress}</span>
                  </div>
                </div>
              </div>
            </Tooltip>
          </Polyline>
        ))}

        {/* Start/end markers for active trips */}
        {tripRoutes.length > 0 &&
          tripRoutes.map((route) => {
            const start = route.positions[0];
            const end = route.positions[route.positions.length - 1];
            if (!start || !end) return null;
            return (
              <React.Fragment key={`markers-${route.id}`}>
                {/* Start marker */}
                <Circle
                  center={start}
                  radius={30}
                  pathOptions={{
                    color: "#10B981",
                    fillColor: "#10B981",
                    fillOpacity: 0.8,
                    weight: 2,
                  }}
                  interactive={false}
                />
                {/* End marker */}
                <Circle
                  center={end}
                  radius={30}
                  pathOptions={{
                    color: "#EF4444",
                    fillColor: "#EF4444",
                    fillOpacity: 0.8,
                    weight: 2,
                  }}
                  interactive={false}
                />
              </React.Fragment>
            );
          })}

        {showGeofences &&
          geofences.map((fence) => (
            <Circle
              key={fence.id}
              center={[fence.center.lat, fence.center.lng]}
              radius={fence.radius}
              pathOptions={{
                color: fence.color,
                fillColor: fence.color,
                fillOpacity: 0.08,
                weight: 2,
                opacity: 0.4,
                dashArray: "6 4",
              }}
              interactive={false}
            />
          ))}

        {vehicles.map((vehicle) => (
          <VehicleMarker
            key={vehicle.id}
            vehicle={vehicle}
            isSelected={selectedVehicleId === vehicle.id}
            onClick={onVehicleClick}
          />
        ))}

        {interactive && <MapControls />}
      </MapContainer>

      <style jsx global>{`
        .vehicle-marker {
          background: none !important;
          border: none !important;
        }
        .leaflet-marker-icon.vehicle-marker {
          transition: transform 1s ease-in-out;
        }
        .leaflet-dragging .leaflet-marker-icon.vehicle-marker {
          transition: none !important;
        }
        .vehicle-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 0;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        }
        .vehicle-popup .leaflet-popup-content {
          margin: 12px;
        }
        .vehicle-popup .leaflet-popup-tip {
          box-shadow: none;
        }
        /* Animated dash for route polylines (scoped to routes pane) */
        .leaflet-routes-pane path {
          animation: dash-move 1.5s linear infinite;
        }
        @keyframes dash-move {
          to {
            stroke-dashoffset: -16;
          }
        }
        /* Route tooltip styling */
        .route-tooltip {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        .route-tooltip .leaflet-tooltip-content {
          margin: 0 !important;
          padding: 0 !important;
          font-family: inherit;
          line-height: 1.4;
        }
        .route-tooltip .leaflet-tooltip-content > div {
          background: white;
          border-radius: 12px;
          padding: 10px 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          border: 1px solid rgba(0,0,0,0.06);
        }
        .dark .route-tooltip .leaflet-tooltip-content > div {
          background: #1e293b;
          border-color: rgba(255,255,255,0.08);
        }
        .route-tooltip .leaflet-tooltip-tip {
          display: none;
        }
      `}</style>
    </div>
  );
}

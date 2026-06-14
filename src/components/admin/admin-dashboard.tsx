"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Map,
  Navigation,
  Users,
  UserCheck,
  BarChart3,
  Grid3x3,
  FileText,
  Bell,
  Settings,
  TrendingUp,
  DollarSign,
  Activity,
  Clock,
  Car,
  ChevronDown,
  Menu,
  X,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { cn, formatCurrency, formatTime } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import {
  mockSystemMetrics,
  mockPartners,
  mockTrips,
  mockNotifications,
  mockWeeklyEarnings,
} from "@/lib/mock-data";
import { MapView } from "@/components/tracking/map-view";
import { ThemeToggle } from "@/components/theme-toggle";
import { NotificationCenter } from "@/components/notification-center";

type AdminPage =
  | "overview"
  | "live-tracking"
  | "active-trips"
  | "partners"
  | "users"
  | "earnings"
  | "heatmap"
  | "reports"
  | "notifications"
  | "settings";

const sidebarItems: { id: AdminPage; label: string; icon: React.ComponentType<any> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "live-tracking", label: "Live Tracking", icon: Map },
  { id: "active-trips", label: "Active Trips", icon: Navigation },
  { id: "partners", label: "Partners", icon: UserCheck },
  { id: "users", label: "Users", icon: Users },
  { id: "earnings", label: "Earnings", icon: DollarSign },
  { id: "heatmap", label: "Heatmap", icon: Grid3x3 },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
];

export function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [activePage, setActivePage] = useState<AdminPage>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const metrics = mockSystemMetrics;

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Active Trips",
            value: metrics.activeTrips,
            icon: Navigation,
            color: "text-blue-500",
            bg: "bg-blue-100 dark:bg-blue-900/30",
          },
          {
            label: "Online Partners",
            value: metrics.onlinePartners,
            icon: UserCheck,
            color: "text-emerald-500",
            bg: "bg-emerald-100 dark:bg-emerald-900/30",
          },
          {
            label: "Waiting Users",
            value: metrics.waitingUsers,
            icon: Users,
            color: "text-amber-500",
            bg: "bg-amber-100 dark:bg-amber-900/30",
          },
          {
            label: "Avg Response",
            value: `${metrics.avgResponseTime}s`,
            icon: Clock,
            color: "text-purple-500",
            bg: "bg-purple-100 dark:bg-purple-900/30",
          },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={cn("rounded-xl p-3", stat.bg)}>
                  <stat.icon className={cn("h-5 w-5", stat.color)} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts & Metrics */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* System Health */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">System Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: "CPU Usage", value: metrics.cpuUsage, color: metrics.cpuUsage > 70 ? "bg-red-500" : "bg-primary" },
                { label: "Memory Usage", value: metrics.memoryUsage, color: metrics.memoryUsage > 70 ? "bg-red-500" : "bg-emerald-500" },
                { label: "API Requests Today", value: 100, color: "bg-blue-500" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.label}</span>
                    <span className="font-medium">
                      {item.label === "API Requests Today"
                        ? metrics.apiRequestsToday.toLocaleString()
                        : `${item.value}%`}
                    </span>
                  </div>
                  <Progress
                    value={item.value}
                    indicatorClassName={item.color}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Uptime</span>
              <span className="text-sm font-medium">14 days</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">WS Connections</span>
              <span className="text-sm font-medium">{metrics.webSocketConnections}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Redis</span>
              <Badge variant="success" className="text-[10px]">
                Connected
              </Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">PostGIS</span>
              <Badge variant="success" className="text-[10px]">
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Trips */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Trips</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTrips.slice(0, 4).map((trip) => (
              <div
                key={trip.id}
                className="flex items-center justify-between rounded-xl bg-gray-50 dark:bg-gray-800/50 p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Car className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{trip.id}</p>
                    <p className="text-xs text-muted-foreground">
                      {trip.pickupAddress.slice(0, 20)}...
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">
                    ${trip.fare.toFixed(2)}
                  </p>
                  <Badge
                    variant={
                      trip.status === "completed"
                        ? "success"
                        : trip.status === "in_progress"
                        ? "info"
                        : "secondary"
                    }
                    className="text-[10px]"
                  >
                    {trip.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderLiveTracking = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Live Tracking Monitor</h3>
        <Badge variant="success" className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </Badge>
      </div>
      <div className="h-[500px] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
        <MapView height="h-full" showGeofences={true} />
      </div>
    </div>
  );

  const renderActiveTrips = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Active Trips ({mockTrips.filter(t => t.status === "in_progress" || t.status === "accepted").length})</h3>
      <div className="space-y-3">
        {mockTrips
          .filter((t) => t.status === "in_progress" || t.status === "accepted")
          .map((trip) => (
            <Card key={trip.id}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="info">{trip.serviceType}</Badge>
                  <span className="text-sm font-semibold">
                    ${trip.fare.toFixed(2)}
                  </span>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-muted-foreground">From:</span>
                    <span>{trip.pickupAddress}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    <span className="text-muted-foreground">To:</span>
                    <span>{trip.dropoffAddress}</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{trip.distance} km</span>
                  <span>{trip.duration} min</span>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );

  const renderPartners = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Partner Management ({mockPartners.length})</h3>
      <div className="space-y-3">
        {mockPartners.map((partner) => (
          <Card key={partner.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar
                    fallback={partner.name}
                    size="md"
                    status={partner.status}
                  />
                  <div>
                    <p className="font-medium">{partner.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {partner.vehicle.name} • {partner.vehicle.plate}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant={
                      partner.status === "online"
                        ? "success"
                        : partner.status === "busy"
                        ? "warning"
                        : "secondary"
                    }
                  >
                    {partner.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">
                    Rating: {partner.rating}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Earnings Analytics</h3>
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Today</p>
            <p className="text-2xl font-bold text-emerald-500">
              {formatCurrency(mockWeeklyEarnings[mockWeeklyEarnings.length - 1].amount * 8)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">This Week</p>
            <p className="text-2xl font-bold">
              {formatCurrency(mockWeeklyEarnings.reduce((a, b) => a + b.amount, 0))}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">Avg per Trip</p>
            <p className="text-2xl font-bold text-purple-500">
              {formatCurrency(18.5)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Weekly Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-3 h-48">
            {mockWeeklyEarnings.map((day) => {
              const maxAmount = Math.max(...mockWeeklyEarnings.map((d) => d.amount));
              const height = (day.amount / maxAmount) * 100;
              return (
                <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-medium">
                    ${day.amount}
                  </span>
                  <div
                    className="w-full rounded-lg bg-gradient-to-t from-primary to-primary/70 transition-all hover:from-primary/80"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[10px] text-muted-foreground">
                    {new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderHeatmap = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Demand Heatmap</h3>
      <div className="h-[400px] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
        <MapView height="h-full" showVehicles={false} showGeofences={true} />
      </div>
      <p className="text-xs text-muted-foreground text-center">
        Hotspots indicate high demand areas based on recent trip data
      </p>
    </div>
  );

  const renderContent = () => {
    switch (activePage) {
      case "overview":
        return renderOverview();
      case "live-tracking":
        return renderLiveTracking();
      case "active-trips":
        return renderActiveTrips();
      case "partners":
        return renderPartners();
      case "earnings":
        return renderEarnings();
      case "heatmap":
        return renderHeatmap();
      case "users":
        return <div className="p-8 text-center text-muted-foreground">User management coming soon</div>;
      case "reports":
        return <div className="p-8 text-center text-muted-foreground">Reports coming soon</div>;
      case "notifications":
        return <div className="p-8 text-center text-muted-foreground">Notification management coming soon</div>;
      case "settings":
        return <div className="p-8 text-center text-muted-foreground">Settings coming soon</div>;
      default:
        return renderOverview();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2 px-6 py-5 border-b border-gray-200 dark:border-gray-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70">
            <Navigation className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-sm">
            Live<span className="text-primary">GP</span>S Admin
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-all",
                activePage === item.id
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={onBack}
            className="flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            ← Back to Demo
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-xl p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <h2 className="text-lg font-semibold hidden sm:block">
              {sidebarItems.find((i) => i.id === activePage)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <NotificationCenter />
            <ThemeToggle />
            <Avatar fallback="Admin" size="sm" />
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-2xl p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70">
                  <Navigation className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold">LiveGPS Admin</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="space-y-1">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-all",
                    activePage === item.id
                      ? "bg-primary text-white"
                      : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
              <Separator className="my-3" />
              <button
                onClick={onBack}
                className="flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                ← Back to Demo
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}

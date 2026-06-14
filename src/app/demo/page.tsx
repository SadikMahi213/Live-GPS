"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Smartphone,
  UserCheck,
  Map,
  LayoutDashboard,
  Presentation,
  Navigation,
  ArrowLeft,
  ChevronRight,
  Activity,
  Database,
  Wifi,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { NotificationCenter } from "@/components/notification-center";
import { useAppStore } from "@/store/app-store";
import { cn } from "@/lib/utils";

// Import all major components
import { MapView } from "@/components/tracking/map-view";
import { MobileFrame } from "@/components/user-app/mobile-frame";
import { LoginScreen } from "@/components/user-app/login-screen";
import { RegisterScreen } from "@/components/user-app/register-screen";
import { HomeScreen } from "@/components/user-app/home-screen";
import { ServiceBookingFlow } from "@/components/user-app/service-booking-flow";
import { PartnerFlow } from "@/components/partner-app/partner-flow";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { PresentationMode } from "@/components/presentation/presentation-mode";
import { ArchitectureModal } from "@/components/shared/architecture-modal";

type TabId = "landing" | "user" | "partner" | "tracking" | "admin" | "presentation";

const tabs: { id: TabId; label: string; icon: React.ComponentType<any> }[] = [
  { id: "landing", label: "Landing", icon: Globe },
  { id: "user", label: "User App", icon: Smartphone },
  { id: "partner", label: "Partner App", icon: UserCheck },
  { id: "tracking", label: "Live Tracking", icon: Map },
  { id: "admin", label: "Admin Panel", icon: LayoutDashboard },
  { id: "presentation", label: "▶ Demo", icon: Presentation },
];

// Health indicators
const healthItems = [
  { label: "Server", value: "Healthy", icon: Cpu, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" },
  { label: "WebSocket", value: "2,034 conn", icon: Wifi, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
  { label: "Redis", value: "Connected", icon: Database, color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30" },
  { label: "PostGIS", value: "Active", icon: Activity, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" },
];

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState<TabId>("landing");
  const {
    partnerMode,
    setPartnerMode,
    setShowArchitectureModal,
    showSystemHealth,
    setShowSystemHealth,
  } = useAppStore();

  const [userScreen, setUserScreen] = useState<"login" | "register" | "home" | "booking">("login");

  const handleUserSuccess = () => {
    setUserScreen("home");
  };

  const handleSelectService = () => {
    setUserScreen("booking");
  };

  const handleBackUser = () => {
    if (userScreen === "booking") {
      setUserScreen("home");
    } else {
      setUserScreen("login");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/25">
                <Navigation className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-sm hidden sm:block">
                Live<span className="text-primary">GP</span>S Demo
              </span>
            </div>

            {/* Tab Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-primary text-white shadow-lg shadow-primary/25"
                      : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-muted-foreground bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                System Online
              </div>
              <button
                onClick={() => setShowSystemHealth(!showSystemHealth)}
                className="rounded-xl p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                title="System Health"
              >
                <Activity className="h-4 w-4" />
              </button>
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile tab navigation */}
          <div className="md:hidden flex overflow-x-auto gap-1 pb-2 -mx-4 px-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap",
                  activeTab === tab.id
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
                )}
              >
                <tab.icon className="h-3 w-3" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* System Health bar */}
      {showSystemHealth && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900"
        >
          <div className="mx-auto max-w-7xl px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">System Health</span>
              <div className="flex items-center gap-4">
                {healthItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <div className={cn("rounded-lg p-1", item.bg)}>
                      <item.icon className={cn("h-3 w-3", item.color)} />
                    </div>
                    <span className="text-[10px] font-medium">{item.label}</span>
                    <span className={cn("text-[10px] font-mono", item.color)}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowSystemHealth(false)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Hide
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        <AnimatePresence mode="wait">
          {/* Landing Page */}
          {activeTab === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Quick action cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "User App", desc: "Passenger flow simulation", icon: Smartphone, color: "from-blue-500 to-blue-600", tab: "user" as TabId },
                  { title: "Partner App", desc: "Driver experience demo", icon: UserCheck, color: "from-emerald-500 to-green-600", tab: "partner" as TabId },
                  { title: "Live Map", desc: "Real-time vehicle tracking", icon: Map, color: "from-amber-500 to-orange-600", tab: "tracking" as TabId },
                  { title: "Start Demo", desc: "Auto-play presentation", icon: Presentation, color: "from-purple-500 to-violet-600", tab: "presentation" as TabId },
                ].map((item) => (
                  <motion.button
                    key={item.title}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(item.tab)}
                    className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 text-left transition-all hover:shadow-lg group"
                  >
                    <div className={cn("inline-flex rounded-xl p-2.5 mb-3 bg-gradient-to-br text-white shadow-lg", item.color)}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-sm">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>

              {/* Map Preview */}
              <Card>
                <CardContent className="p-0">
                  <div className="h-[300px] lg:h-[400px]">
                    <MapView
                      height="h-full"
                      showGeofences={true}
                      interactive={true}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Info cards */}
              <div className="grid sm:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 text-sm font-medium mb-1">
                      <Activity className="h-4 w-4 text-primary" />
                      Live Tracking Active
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Vehicles update position every 3 seconds via WebSocket simulation
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 text-sm font-medium mb-1">
                      <Database className="h-4 w-4 text-emerald-500" />
                      Mock Data Layer
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Realistic mock data for vehicles, users, partners, and trips
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 text-sm font-medium mb-1">
                      <Presentation className="h-4 w-4 text-purple-500" />
                      Presentation Ready
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Click the Presentation tab for an automated 24-second demo flow
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          )}

          {/* User App */}
          {activeTab === "user" && (
            <motion.div
              key="user"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex justify-center"
            >
              <MobileFrame
                title={
                  userScreen === "login"
                    ? ""
                    : userScreen === "register"
                    ? ""
                    : userScreen === "booking"
                    ? "Your Trip"
                    : "LiveGPS"
                }
                showBack={userScreen !== "login"}
                onBack={handleBackUser}
                rightAction={
                  <button
                    onClick={() => setPartnerMode(!partnerMode)}
                    className={cn(
                      "text-[10px] px-2 py-1 rounded-full font-medium transition-colors",
                      partnerMode
                        ? "bg-primary text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-muted-foreground"
                    )}
                  >
                    {partnerMode ? "Partner" : "User"}
                  </button>
                }
              >
                {userScreen === "login" && (
                  <LoginScreen
                    onSwitchToRegister={() => setUserScreen("register")}
                    onSuccess={handleUserSuccess}
                  />
                )}
                {userScreen === "register" && (
                  <RegisterScreen
                    onSwitchToLogin={() => setUserScreen("login")}
                    onSuccess={handleUserSuccess}
                  />
                )}
                {userScreen === "home" && (
                  <HomeScreen onSelectService={handleSelectService} />
                )}
                {userScreen === "booking" && (
                  <ServiceBookingFlow onBack={() => setUserScreen("home")} />
                )}
              </MobileFrame>
            </motion.div>
          )}

          {/* Partner App */}
          {activeTab === "partner" && (
            <motion.div
              key="partner"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex justify-center"
            >
              <MobileFrame
                title="Partner Hub"
                showBack={false}
              >
                <PartnerFlow onBack={() => setActiveTab("landing")} />
              </MobileFrame>
            </motion.div>
          )}

          {/* Live Tracking */}
          {activeTab === "tracking" && (
            <motion.div
              key="tracking"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Live Tracking Dashboard</h2>
                  <p className="text-sm text-muted-foreground">
                    Real-time vehicle positions updating every 3 seconds
                  </p>
                </div>
                <Badge variant="success" className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live
                </Badge>
              </div>
              <div className="h-[600px] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
                <MapView
                  height="h-full"
                  showGeofences={true}
                  interactive={true}
                />
              </div>
            </motion.div>
          )}

          {/* Admin Dashboard */}
          {activeTab === "admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 -mx-4 sm:-mx-6 lg:-mx-8"
            >
              <div className="h-[calc(100vh-8rem)]">
                <AdminDashboard onBack={() => setActiveTab("landing")} />
              </div>
            </motion.div>
          )}

          {/* Presentation Mode */}
          {activeTab === "presentation" && (
            <motion.div
              key="presentation"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <PresentationMode />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Architecture Modal */}
      <ArchitectureModal />

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 mt-12">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
            <span>LiveGPS Demo — Enterprise Real-Time Tracking Platform</span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowArchitectureModal(true)}
                className="hover:text-foreground transition-colors"
              >
                Architecture
              </button>
              <button
                onClick={() => setShowSystemHealth(!showSystemHealth)}
                className="hover:text-foreground transition-colors"
              >
                System Health
              </button>
              <span>Built with Next.js + TypeScript</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

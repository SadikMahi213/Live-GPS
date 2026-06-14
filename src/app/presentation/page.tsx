"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Navigation,
  Smartphone,
  UserCheck,
  Map,
  LayoutDashboard,
  ChevronDown,
  ArrowRight,
  Star,
  Activity,
  Wifi,
  Database,
  Cpu,
  Play,
  CheckCircle2,
  Users,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAppStore } from "@/store/app-store";
import { cn, formatCurrency } from "@/lib/utils";
import { getMockSocket } from "@/lib/socket-simulation";
import {
  mockSystemMetrics,
  mockWeeklyEarnings,
  mockPartners,
  mockTrips,
} from "@/lib/mock-data";
import { MapView } from "@/components/tracking/map-view";
import { MobileFrame } from "@/components/user-app/mobile-frame";
import { LoginScreen } from "@/components/user-app/login-screen";
import { HomeScreen } from "@/components/user-app/home-screen";
import { PartnerFlow } from "@/components/partner-app/partner-flow";
import { ArchitectureModal } from "@/components/shared/architecture-modal";

// ============================================
// Section IDs for scroll spy
// ============================================

const SECTIONS = [
  { id: "hero", label: "Overview" },
  { id: "tracking", label: "Live Map" },
  { id: "user-app", label: "User App" },
  { id: "partner-app", label: "Partner App" },
  { id: "admin", label: "Admin" },
  { id: "cta", label: "Get Started" },
] as const;

// ============================================
// System Health Indicators
// ============================================

const healthItems = [
  { label: "Server", value: "Healthy", icon: Cpu, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" },
  { label: "WebSocket", value: "2,034 conn", icon: Wifi, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
  { label: "Redis", value: "Connected", icon: Database, color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30" },
  { label: "PostGIS", value: "Active", icon: Activity, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" },
];

// ============================================
// Section Wrapper with scroll animation
// ============================================

function Section({
  id,
  children,
  className,
  gradient,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative min-h-screen flex items-center py-24",
        gradient && "bg-gradient-to-b from-primary/[0.03] via-transparent to-transparent",
        className
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

// ============================================
// Section Label
// ============================================

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6">
      <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
      {children}
    </div>
  );
}

// ============================================
// Presentation Page
// ============================================

export default function PresentationPage() {
  const { theme, setShowArchitectureModal, setShowSystemHealth, showSystemHealth } = useAppStore();

  // Socket simulation
  useEffect(() => {
    const socket = getMockSocket();
    socket.startPositionUpdates();
    socket.startMetricsUpdates();
    return () => {
      // Don't destroy on unmount since other pages use it
    };
  }, []);

  // Scroll spy
  const [activeSection, setActiveSection] = useState("hero");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) {
        sectionRefs.current[id] = el;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ============================================ */}
      {/* Sticky Header */}
      {/* ============================================ */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70">
              <Navigation className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-bold">
              Live<span className="text-primary">GP</span>S
            </span>
          </div>

          {/* Section nav */}
          <nav className="hidden md:flex items-center gap-1">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={cn(
                  "rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-all",
                  activeSection === section.id
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
                )}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setShowArchitectureModal(true)}
              className="rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors hidden sm:block"
            >
              Architecture
            </button>
          </div>
        </div>
      </header>

      {/* ============================================ */}
      {/* Section 1: Hero / Overview */}
      {/* ============================================ */}
      <Section id="hero" className="pt-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <SectionLabel>Enterprise Real-Time Tracking Platform</SectionLabel>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              LiveGPS{" "}
              <span className="text-primary">Platform</span>
              <br />
              <span className="text-2xl sm:text-3xl text-muted-foreground font-normal">
                Interactive Product Demo
              </span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
              A fully interactive walkthrough of our enterprise real-time GPS tracking platform. 
              Explore every module — from the user mobile app to the admin dashboard.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3 max-w-md">
              {[
                { value: "99.9%", label: "Uptime" },
                { value: "<2s", label: "Response" },
                { value: "150+", label: "Partners" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-primary/5 border border-primary/10 p-3 text-center">
                  <div className="text-lg font-bold text-primary">{s.value}</div>
                  <div className="text-[10px] text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                className="gap-2"
                onClick={() => scrollTo("tracking")}
              >
                Explore Demo
                <ChevronDown className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowArchitectureModal(true)}
              >
                View Architecture
              </Button>
            </div>
          </motion.div>

          {/* Right: System health cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {/* Active demo status */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-semibold text-sm">Demo Active</span>
                </div>
                <Badge variant="success" className="text-[10px]">
                  Running
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {healthItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className={cn("rounded-lg p-1.5", item.bg)}>
                      <item.icon className={cn("h-3.5 w-3.5", item.color)} />
                    </div>
                    <div>
                      <div className="text-[10px] text-muted-foreground">{item.label}</div>
                      <div className="text-xs font-medium">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Module quick nav cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Smartphone, label: "User App", color: "from-blue-500 to-blue-600", section: "user-app" as const },
                { icon: UserCheck, label: "Partner App", color: "from-emerald-500 to-green-600", section: "partner-app" as const },
                { icon: Map, label: "Live Map", color: "from-amber-500 to-orange-600", section: "tracking" as const },
                { icon: LayoutDashboard, label: "Admin Panel", color: "from-purple-500 to-violet-600", section: "admin" as const },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.section)}
                  className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-3 text-left transition-all hover:shadow-md hover:border-primary/20 group"
                >
                  <div className={cn("inline-flex rounded-lg p-1.5 mb-2 bg-gradient-to-br text-white shadow-sm", item.color)}>
                    <item.icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="text-xs font-medium">{item.label}</div>
                  <ArrowRight className="h-3 w-3 text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {/* System health bar toggle */}
            <button
              onClick={() => setShowSystemHealth(!showSystemHealth)}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-800 p-3 text-left text-xs text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors flex items-center justify-between"
            >
              <span>System Health Monitor</span>
              <Activity className="h-3.5 w-3.5" />
            </button>

            {showSystemHealth && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="overflow-hidden"
              >
                <Card className="p-4 space-y-3">
                  {[
                    { label: "CPU Usage", value: mockSystemMetrics.cpuUsage },
                    { label: "Memory", value: mockSystemMetrics.memoryUsage },
                    { label: "API Requests Today", value: 100 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-medium">
                          {item.label === "API Requests Today"
                            ? mockSystemMetrics.apiRequestsToday.toLocaleString()
                            : `${item.value}%`}
                        </span>
                      </div>
                      <Progress
                        value={item.value}
                        indicatorClassName={item.value > 70 ? "bg-red-500" : "bg-primary"}
                      />
                    </div>
                  ))}
                  <div className="flex justify-between text-[11px]">
                    <span className="text-muted-foreground">Uptime</span>
                    <span className="font-medium">14 days</span>
                  </div>
                </Card>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] text-muted-foreground">Scroll to explore</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </motion.div>
      </Section>

      {/* ============================================ */}
      {/* Section 2: Live Tracking Map */}
      {/* ============================================ */}
      <Section id="tracking" gradient className="flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <SectionLabel>Real-Time Tracking</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            Live Vehicle <span className="text-primary">Tracking Dashboard</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Vehicles update position every 3 seconds via WebSocket simulation. 
            Click any vehicle to see details. Toggle between map and satellite views.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-xl"
        >
          <MapView height="h-full" showGeofences={true} interactive={true} />
        </motion.div>

        {/* Feature highlights */}
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {[
            { icon: Navigation, title: "4 Live Vehicles", desc: "Moving markers with heading, speed badges, and battery indicators" },
            { icon: Map, title: "Route Polylines", desc: "Animated dashed routes with hover tooltips showing fare, distance, ETA" },
            { icon: Activity, title: "Geo-Fence Zones", desc: "Times Square, Financial District, and Central Park geofence overlays" },
          ].map((f) => (
            <div key={f.title} className="flex items-start gap-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <f.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold">{f.title}</h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ============================================ */}
      {/* Section 3: User App */}
      {/* ============================================ */}
      <Section id="user-app" className="flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <SectionLabel>Mobile App Simulation</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            Passenger <span className="text-primary">User App</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A fully interactive mobile app simulation inside an iPhone-style frame. 
            Log in, select a service, and experience the complete booking flow.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center gap-10"
        >
          {/* Mobile frame */}
          <div className="shrink-0">
            <MobileFrame title="LiveGPS" className="h-[600px]">
              <HomeScreen onSelectService={() => {}} />
            </MobileFrame>
          </div>

          {/* Feature list */}
          <div className="space-y-5 max-w-lg">
            {[
              { icon: Smartphone, title: "Service Selection", desc: "Choose from Ride, Delivery, Parcel, or Rental with real-time ETA and pricing" },
              { icon: Navigation, title: "Live Tracking", desc: "See your assigned vehicle approach on the map with ETA countdown" },
              { icon: Star, title: "Rating System", desc: "Rate your experience after each completed trip" },
              { icon: Users, title: "Call & Chat", desc: "Direct communication with your driver via in-app call and chat" },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <f.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">{f.title}</h4>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}

            {/* Demo flow steps */}
            <Card className="p-4 mt-4">
              <h4 className="text-xs font-semibold mb-3">Booking Flow Timeline</h4>
              <div className="space-y-2">
                {[
                  "User selects service → Request sent",
                  "Nearest partner receives notification",
                  "Partner accepts → ETA displayed",
                  "Vehicle arrives → Trip in progress",
                  "Trip completes → Rating screen",
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-2 text-[11px]">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[9px] font-bold text-primary">
                      {i + 1}
                    </div>
                    <span className="text-muted-foreground">{step}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </motion.div>
      </Section>

      {/* ============================================ */}
      {/* Section 4: Partner App */}
      {/* ============================================ */}
      <Section id="partner-app" gradient className="flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <SectionLabel>Driver Experience</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            Partner <span className="text-primary">Mobile App</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The partner-side experience with online/offline toggling, 
            incoming trip requests, earnings tracking, and trip history.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center gap-10"
        >
          {/* Partner feature list */}
          <div className="space-y-5 max-w-lg order-2 lg:order-1">
            {[
              { icon: UserCheck, title: "Online/Offline Toggle", desc: "Animated toggle to go online and receive trip requests" },
              { icon: CheckCircle2, title: "Accept / Reject", desc: "Review incoming trips with fare, distance, and ETA before deciding" },
              { icon: DollarSign, title: "Earnings Dashboard", desc: "Real-time earnings tracking with daily, weekly, and monthly views" },
              { icon: TrendingUp, title: "Trip History & Profile", desc: "Complete trip history, ratings, acceptance rate, and vehicle info" },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <f.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold">{f.title}</h4>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile frame */}
          <div className="shrink-0 order-1 lg:order-2">
            <MobileFrame title="Partner Hub" className="h-[600px]">
              <PartnerFlow onBack={() => {}} />
            </MobileFrame>
          </div>
        </motion.div>
      </Section>

      {/* ============================================ */}
      {/* Section 5: Admin Dashboard Preview */}
      {/* ============================================ */}
      <Section id="admin" className="flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <SectionLabel>Enterprise Control Center</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            Admin <span className="text-primary">Dashboard</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Full enterprise management panel with live monitoring, 
            analytics, partner management, and reporting.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full space-y-6"
        >
          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Active Trips", value: mockSystemMetrics.activeTrips, icon: Navigation, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
              { label: "Online Partners", value: mockSystemMetrics.onlinePartners, icon: UserCheck, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" },
              { label: "Waiting Users", value: mockSystemMetrics.waitingUsers, icon: Users, color: "text-amber-500", bg: "bg-amber-100 dark:bg-amber-900/30" },
              { label: "Avg Response", value: `${mockSystemMetrics.avgResponseTime}s`, icon: Activity, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-muted-foreground">{stat.label}</p>
                      <p className="text-xl font-bold mt-0.5">{stat.value}</p>
                    </div>
                    <div className={cn("rounded-xl p-2.5", stat.bg)}>
                      <stat.icon className={cn("h-4 w-4", stat.color)} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent trips */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-sm">Recent Trips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockTrips.slice(0, 4).map((trip) => (
                    <div
                      key={trip.id}
                      className="flex items-center justify-between rounded-xl bg-gray-50 dark:bg-gray-800/50 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                          <Navigation className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs font-medium">{trip.id}</p>
                          <p className="text-[10px] text-muted-foreground">{trip.pickupAddress.slice(0, 18)}...</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium">${trip.fare.toFixed(2)}</p>
                        <Badge
                          variant={trip.status === "completed" ? "success" : trip.status === "in_progress" ? "info" : "secondary"}
                          className="text-[8px] px-1 py-0"
                        >
                          {trip.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Weekly earnings chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Weekly Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-2 h-40">
                  {mockWeeklyEarnings.map((day) => {
                    const maxAmount = Math.max(...mockWeeklyEarnings.map((d) => d.amount));
                    const height = (day.amount / maxAmount) * 100;
                    return (
                      <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-[8px] font-medium">${day.amount}</span>
                        <div className="w-full rounded-md bg-gradient-to-t from-primary to-primary/70" style={{ height: `${height}%` }} />
                        <span className="text-[7px] text-muted-foreground">
                          {new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Partners preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Active Partners</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {mockPartners.slice(0, 5).map((partner) => (
                  <div key={partner.id} className="flex items-center gap-2 rounded-xl bg-gray-50 dark:bg-gray-800/50 p-2.5">
                    <Avatar fallback={partner.name} size="sm" status={partner.status} />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium truncate">{partner.name}</p>
                      <p className="text-[9px] text-muted-foreground truncate">{partner.vehicle.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </Section>

      {/* ============================================ */}
      {/* Section 6: CTA */}
      {/* ============================================ */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-blue-600" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-4xl px-4 text-center space-y-8"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Ready to Transform Your
            <br />
            Logistics Operations?
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            This interactive demo showcases the full capabilities of the LiveGPS platform. 
            Contact us for a personalized walkthrough or to discuss your specific requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="xl"
              className="bg-white text-primary hover:bg-white/90 shadow-xl gap-2"
              onClick={() => scrollTo("tracking")}
            >
              <Play className="h-5 w-5" />
              Explore the Demo
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
              onClick={() => setShowArchitectureModal(true)}
            >
              View Architecture
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70">
                <Navigation className="h-3 w-3 text-white" />
              </div>
              <span className="font-bold text-foreground">Live<span className="text-primary">GP</span>S</span>
            </div>
            <span>Enterprise Real-Time Tracking Platform — Interactive Product Demo</span>
            <span>Built with Next.js + TypeScript</span>
          </div>
        </div>
      </footer>

      {/* Architecture Modal */}
      <ArchitectureModal />
    </div>
  );
}

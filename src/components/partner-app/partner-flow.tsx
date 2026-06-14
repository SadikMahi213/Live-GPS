"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Navigation,
  Power,
  DollarSign,
  Clock,
  Star,
  TrendingUp,
  Calendar,
  User,
  Phone,
  MessageCircle,
  CheckCircle2,
  XCircle,
  MapPin,
  ChevronRight,
  BarChart3,
  History,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useAppStore } from "@/store/app-store";
import { cn, formatCurrency, formatTime } from "@/lib/utils";
import { mockWeeklyEarnings } from "@/lib/mock-data";

type PartnerView = "home" | "earnings" | "history" | "profile";

export function PartnerFlow({ onBack }: { onBack: () => void }) {
  const {
    currentPartner,
    partnerOnline,
    setPartnerOnline,
    currentTrip,
    tripStatus,
    acceptTrip,
    rejectTrip,
  } = useAppStore();

  const [view, setView] = useState<PartnerView>("home");

  const partner = currentPartner;

  if (!partner) return null;

  const renderHome = () => (
    <div className="space-y-4 pt-2">
      {/* Online/Offline Toggle */}
      <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-semibold">{partner.name}</p>
            <p className="text-xs text-muted-foreground">
              {partner.vehicle.name} • {partner.vehicle.plate}
            </p>
          </div>
          <button
            onClick={() => setPartnerOnline(!partnerOnline)}
            className={cn(
              "relative flex h-10 w-20 items-center rounded-full p-1 transition-all",
              partnerOnline
                ? "bg-emerald-500"
                : "bg-gray-300 dark:bg-gray-700"
            )}
          >
            <motion.div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full shadow-lg",
                partnerOnline ? "bg-white" : "bg-gray-400"
              )}
              animate={{ x: partnerOnline ? 40 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <Power
                className={cn(
                  "h-4 w-4",
                  partnerOnline ? "text-emerald-500" : "text-white"
                )}
              />
            </motion.div>
          </button>
        </div>

        {partnerOnline && (
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1 text-emerald-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Online
            </div>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">
              {partner.todayTrips} trips today
            </span>
          </div>
        )}
      </div>

      {/* Incoming request */}
      <AnimatePresence>
        {currentTrip && tripStatus === "requesting" && partnerOnline && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="rounded-2xl bg-primary/5 border border-primary/20 p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <Badge variant="info" className="animate-pulse">
                New Request
              </Badge>
              <span className="text-xs text-muted-foreground">
                {currentTrip.distance} km away
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">
                  {currentTrip.pickupAddress}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="h-4 w-4 text-red-500" />
                <span className="text-sm font-medium">
                  {currentTrip.dropoffAddress}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4 text-emerald-500" />
                <span className="font-semibold">
                  ${currentTrip.fare.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{currentTrip.duration} min</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Navigation className="h-4 w-4" />
                <span>{currentTrip.distance} km</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="default"
                className="flex-1 gap-2"
                onClick={acceptTrip}
              >
                <CheckCircle2 className="h-4 w-4" />
                Accept
              </Button>
              <Button
                variant="outline"
                className="flex-1 gap-2 text-red-500 hover:text-red-600 border-red-200 hover:border-red-300"
                onClick={rejectTrip}
              >
                <XCircle className="h-4 w-4" />
                Reject
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active trip info */}
      {currentTrip && tripStatus === "accepted" && (
        <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 space-y-3">
          <Badge variant="info">Active Trip</Badge>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar fallback="AT" size="sm" />
              <div>
                <p className="text-sm font-medium">Alex Thompson</p>
                <p className="text-[10px] text-muted-foreground">Passenger</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-emerald-600 text-sm">
              <Navigation className="h-4 w-4" />
              Navigate
            </div>
          </div>

          <Separator />

          <div className="flex gap-3">
            <Button variant="secondary" size="sm" className="flex-1 gap-2">
              <Phone className="h-4 w-4" />
              Call
            </Button>
            <Button variant="secondary" size="sm" className="flex-1 gap-2">
              <MessageCircle className="h-4 w-4" />
              Chat
            </Button>
          </div>
        </div>
      )}

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <DollarSign className="h-4 w-4" />
            Today's Earnings
          </div>
          <div className="text-2xl font-bold">
            {formatCurrency(partner.earnings.today)}
          </div>
          <div className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            +12% from yesterday
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Star className="h-4 w-4" />
            Rating
          </div>
          <div className="text-2xl font-bold">{partner.rating}</div>
          <div className="text-xs text-muted-foreground mt-1">
            {partner.tripsCount} total trips
          </div>
        </Card>
      </div>

      {/* Navigation */}
      <div className="space-y-1">
        {[
          { icon: BarChart3, label: "Earnings Dashboard", view: "earnings" as const },
          { icon: History, label: "Trip History", view: "history" as const },
          { icon: User, label: "Profile", view: "profile" as const },
        ].map((item) => (
          <button
            key={item.view}
            onClick={() => setView(item.view)}
            className="flex w-full items-center justify-between rounded-xl px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            <div className="flex items-center gap-3">
              <item.icon className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">{item.label}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </button>
        ))}
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Earnings Dashboard</h3>
        <button
          onClick={() => setView("home")}
          className="text-xs text-primary hover:underline"
        >
          Back
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Today", amount: partner.earnings.today },
          { label: "Week", amount: partner.earnings.week },
          { label: "Month", amount: partner.earnings.month },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-3 text-center"
          >
            <div className="text-[10px] text-muted-foreground">
              {item.label}
            </div>
            <div className="text-sm font-bold">
              {formatCurrency(item.amount)}
            </div>
          </div>
        ))}
      </div>

      {/* Simple chart bars */}
      <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4">
        <h4 className="text-sm font-medium mb-3">This Week</h4>
        <div className="flex items-end gap-2 h-24">
          {mockWeeklyEarnings.map((day) => {
            const maxAmount = Math.max(...mockWeeklyEarnings.map((d) => d.amount));
            const height = (day.amount / maxAmount) * 100;
            return (
              <div
                key={day.date}
                className="flex-1 flex flex-col items-center gap-1"
              >
                <div
                  className="w-full rounded-lg bg-primary/70 transition-all hover:bg-primary"
                  style={{ height: `${height}%` }}
                />
                <span className="text-[8px] text-muted-foreground">
                  {new Date(day.date).toLocaleDateString("en-US", {
                    weekday: "short",
                  })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <Button variant="outline" className="w-full" onClick={() => setView("home")}>
        Back to Home
      </Button>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Trip History</h3>
        <button
          onClick={() => setView("home")}
          className="text-xs text-primary hover:underline"
        >
          Back
        </button>
      </div>

      {[
        { id: "TRIP-0042", fare: 24.5, distance: 3.2, time: "10:30 AM", status: "Completed" },
        { id: "TRIP-0041", fare: 18.0, distance: 2.1, time: "9:15 AM", status: "Completed" },
        { id: "TRIP-0040", fare: 32.0, distance: 5.8, time: "8:00 AM", status: "Completed" },
        { id: "TRIP-0039", fare: 15.5, distance: 1.9, time: "Yesterday", status: "Completed" },
      ].map((trip) => (
        <div
          key={trip.id}
          className="flex items-center justify-between rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-3"
        >
          <div>
            <p className="text-sm font-medium">${trip.fare.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">
              {trip.distance} km • {trip.time}
            </p>
          </div>
          <Badge variant="success" className="text-[10px]">
            {trip.status}
          </Badge>
        </div>
      ))}

      <Button variant="outline" className="w-full" onClick={() => setView("home")}>
        Back to Home
      </Button>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Profile</h3>
        <button
          onClick={() => setView("home")}
          className="text-xs text-primary hover:underline"
        >
          Back
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 text-center">
        <Avatar fallback={partner.name} size="xl" className="mx-auto mb-3" />
        <h3 className="font-semibold">{partner.name}</h3>
        <p className="text-sm text-muted-foreground">{partner.email}</p>
        <p className="text-sm text-muted-foreground">{partner.phone}</p>
        <div className="mt-3 flex items-center justify-center gap-4">
          <div className="text-center">
            <div className="font-bold">{partner.rating}</div>
            <div className="text-[10px] text-muted-foreground">Rating</div>
          </div>
          <div className="text-center">
            <div className="font-bold">{partner.tripsCount}</div>
            <div className="text-[10px] text-muted-foreground">Trips</div>
          </div>
          <div className="text-center">
            <div className="font-bold">{partner.acceptanceRate}%</div>
            <div className="text-[10px] text-muted-foreground">Acceptance</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Vehicle</span>
          <span className="font-medium">{partner.vehicle.name}</span>
        </div>
        <Separator />
        <div className="flex justify-between">
          <span className="text-muted-foreground">Plate</span>
          <span className="font-medium">{partner.vehicle.plate}</span>
        </div>
        <Separator />
        <div className="flex justify-between">
          <span className="text-muted-foreground">Type</span>
          <span className="font-medium capitalize">{partner.vehicle.type}</span>
        </div>
        <Separator />
        <div className="flex justify-between">
          <span className="text-muted-foreground">Joined</span>
          <span className="font-medium">
            {new Date(partner.joinedAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <Button variant="outline" className="w-full" onClick={() => setView("home")}>
        Back to Home
      </Button>
    </div>
  );

  return (
    <>
      {view === "home" && renderHome()}
      {view === "earnings" && renderEarnings()}
      {view === "history" && renderHistory()}
      {view === "profile" && renderProfile()}
    </>
  );
}

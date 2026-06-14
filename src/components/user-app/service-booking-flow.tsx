"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Navigation,
  Phone,
  MessageCircle,
  Star,
  Clock,
  DollarSign,
  ChevronRight,
  CheckCircle2,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { useAppStore } from "@/store/app-store";
import { getRandomLandmark } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { LatLng, TripStatus } from "@/lib/types";
import { MapView } from "@/components/tracking/map-view";

const statusSteps: { status: TripStatus; label: string }[] = [
  { status: "searching", label: "Finding a partner..." },
  { status: "accepted", label: "Partner is on the way" },
  { status: "arriving", label: "Partner is arriving" },
  { status: "in_progress", label: "On the way to destination" },
  { status: "completed", label: "Trip completed" },
];

const tripMessages: Record<TripStatus, string> = {
  requesting: "Requesting trip...",
  searching: "Searching for nearby partners...",
  accepted: "Partner has accepted your request!",
  arriving: "Partner is arriving at your location",
  in_progress: "You're on your way!",
  completed: "You've arrived at your destination",
  cancelled: "Trip cancelled",
};

export function ServiceBookingFlow({ onBack }: { onBack: () => void }) {
  const {
    selectedService,
    currentTrip,
    tripStatus,
    requestTrip,
    cancelTrip,
    completeTrip,
    eta,
    setEta,
  } = useAppStore();

  const [rating, setRating] = useState(0);
  const [pickup] = useState<LatLng>(getRandomLandmark());
  const [dropoff] = useState<LatLng>(getRandomLandmark());
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (tripStatus === "searching") {
      requestTrip(pickup, dropoff);
    }
  }, []);

  // ETA countdown
  useEffect(() => {
    if (eta > 0 && (tripStatus === "arriving" || tripStatus === "in_progress")) {
      setCountdown(eta);
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            if (tripStatus === "arriving") return 0;
            completeTrip();
            return 0;
          }
          return prev - 1;
        });
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [eta, tripStatus]);

  const handleRatingSubmit = () => {
    useAppStore.getState().rateTrip(rating);
    onBack();
  };

  return (
    <div className="space-y-4 pt-2">
      {/* Current step indicator */}
      <div className="flex items-center justify-between">
        <Badge
          variant={
            tripStatus === "completed"
              ? "success"
              : tripStatus === "cancelled"
              ? "destructive"
              : "info"
          }
          className="flex items-center gap-1.5"
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full animate-pulse",
              tripStatus === "searching" || tripStatus === "in_progress"
                ? "bg-current"
                : "bg-transparent"
            )}
          />
          {tripMessages[tripStatus]}
        </Badge>
        <button
          onClick={onBack}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Cancel
        </button>
      </div>

      {/* Progress steps */}
      <div className="flex items-center justify-between px-2">
        {statusSteps.map((step, i) => {
          const currentIdx = statusSteps.findIndex(
            (s) => s.status === tripStatus
          );
          const isActive = i <= currentIdx;
          const isCurrent = i === currentIdx;

          return (
            <div key={step.status} className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-medium transition-all",
                  isActive
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-400 dark:bg-gray-800"
                )}
              >
                {isActive ? <CheckCircle2 className="h-3 w-3" /> : i + 1}
              </div>
              <span
                className={cn(
                  "mt-1 text-[8px] text-center leading-tight max-w-12",
                  isCurrent
                    ? "font-medium text-primary"
                    : "text-muted-foreground"
                )}
              >
                {step.label.split(" ")[0]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Animated content based on status */}
      <AnimatePresence mode="wait">
        {/* Searching state */}
        {tripStatus === "searching" && (
          <motion.div
            key="searching"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="rounded-2xl bg-primary/5 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 animate-pulse">
                <Navigation className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold">Finding your ride</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Searching for nearby partners...
              </p>
              <Progress
                value={45}
                className="mt-4 max-w-xs mx-auto"
                indicatorClassName="bg-primary"
              />
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                cancelTrip();
                onBack();
              }}
            >
              Cancel Request
            </Button>
          </motion.div>
        )}

        {/* Driver assigned / arriving */}
        {(tripStatus === "accepted" || tripStatus === "arriving") && (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {/* Driver info card */}
            <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar fallback="CR" size="lg" status="online" />
                <div className="flex-1">
                  <p className="font-semibold">Carlos Rivera</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    4.9 • Tesla Model 3 • ABC-1234
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">
                    {countdown}
                  </div>
                  <div className="text-[10px] text-muted-foreground">min</div>
                </div>
              </div>

              <Progress
                value={tripStatus === "arriving" ? 75 : 40}
                className="mb-3"
                indicatorClassName="bg-primary"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  ETA: {countdown} min
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <DollarSign className="h-3 w-3" />
                  {currentTrip?.fare ? `$${currentTrip.fare.toFixed(2)}` : "---"}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1 gap-2">
                <Phone className="h-4 w-4" />
                Call
              </Button>
              <Button variant="secondary" className="flex-1 gap-2">
                <MessageCircle className="h-4 w-4" />
                Chat
              </Button>
            </div>
          </motion.div>
        )}

        {/* In progress */}
        {tripStatus === "in_progress" && (
          <motion.div
            key="in_progress"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar fallback="CR" size="lg" status="busy" />
                <div className="flex-1">
                  <p className="font-semibold">Carlos Rivera</p>
                  <p className="text-xs text-muted-foreground">
                    Tesla Model 3 • ABC-1234
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">
                    {countdown}
                  </div>
                  <div className="text-[10px] text-muted-foreground">min</div>
                </div>
              </div>

              <Progress
                value={45}
                className="mb-3"
                indicatorClassName="bg-primary"
              />

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-primary" />
                  <span className="text-muted-foreground">From: Times Square</span>
                </div>
                <ChevronRight className="h-3 w-3 text-muted-foreground" />
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-red-500" />
                  <span className="text-muted-foreground">To: Destination</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1 gap-2">
                <Phone className="h-4 w-4" />
                Call
              </Button>
              <Button variant="secondary" className="flex-1 gap-2">
                <MessageCircle className="h-4 w-4" />
                Chat
              </Button>
            </div>

            <div className="rounded-2xl bg-gray-50 dark:bg-gray-900 p-3 text-xs text-muted-foreground space-y-1">
              <div className="flex justify-between">
                <span>Trip ID</span>
                <span className="font-mono">{currentTrip?.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Fare</span>
                <span className="font-medium">
                  ${currentTrip?.fare.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Distance</span>
                <span>{currentTrip?.distance} km</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Completed */}
        {tripStatus === "completed" && (
          <motion.div
            key="completed"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 p-6 text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                <CheckCircle2 className="h-8 w-8 text-emerald-500" />
              </div>
              <h3 className="text-lg font-bold">Trip Completed!</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Thank you for riding with LiveGPS
              </p>
              <div className="mt-3 flex items-center justify-center gap-4 text-sm">
                <div className="text-center">
                  <div className="font-semibold">
                    ${currentTrip?.fare.toFixed(2)}
                  </div>
                  <div className="text-xs text-muted-foreground">Fare</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">
                    {currentTrip?.distance} km
                  </div>
                  <div className="text-xs text-muted-foreground">Distance</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold">
                    {currentTrip?.duration} min
                  </div>
                  <div className="text-xs text-muted-foreground">Duration</div>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
              <h4 className="text-sm font-semibold text-center mb-3">
                Rate your experience
              </h4>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={cn(
                        "h-8 w-8 transition-colors",
                        star <= rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-300 dark:text-gray-600"
                      )}
                    />
                  </button>
                ))}
              </div>
              <Button
                className="w-full mt-4"
                onClick={handleRatingSubmit}
                disabled={rating === 0}
              >
                Submit Rating
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini map */}
      <div className="h-32 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800">
        <MapView
          showGeofences={false}
          height="h-full"
          interactive={false}
        />
      </div>
    </div>
  );
}

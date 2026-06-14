"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RefreshCw,
  Smartphone,
  Navigation,
  CheckCircle2,
  User,
  Truck,
  DollarSign,
  BarChart3,
  Map,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAppStore } from "@/store/app-store";
import { cn } from "@/lib/utils";
import { MapView } from "@/components/tracking/map-view";

interface DemoStepData {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  color: string;
}

const demoSteps: DemoStepData[] = [
  {
    id: "user_booking",
    icon: Smartphone,
    title: "User Books Service",
    description: "User opens the app and requests a ride",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "partner_receives",
    icon: User,
    title: "Partner Receives Request",
    description: "Nearest partner gets the trip notification",
    color: "from-violet-500 to-purple-600",
  },
  {
    id: "partner_accepts",
    icon: CheckCircle2,
    title: "Partner Accepts",
    description: "Partner accepts the trip and heads to pickup",
    color: "from-emerald-500 to-green-600",
  },
  {
    id: "vehicle_moving",
    icon: Navigation,
    title: "Vehicle En Route",
    description: "Vehicle is moving on the map with live tracking",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: "eta_changing",
    icon: Map,
    title: "ETA Updates Live",
    description: "ETA changes in real-time as vehicle progresses",
    color: "from-sky-500 to-cyan-600",
  },
  {
    id: "trip_completes",
    icon: Truck,
    title: "Trip Completes",
    description: "Vehicle arrives at destination",
    color: "from-emerald-500 to-green-600",
  },
  {
    id: "payment_success",
    icon: DollarSign,
    title: "Payment Successful",
    description: "Payment processed automatically",
    color: "from-purple-500 to-violet-600",
  },
  {
    id: "admin_update",
    icon: BarChart3,
    title: "Dashboard Updates",
    description: "Admin panel reflects all changes in real-time",
    color: "from-rose-500 to-pink-600",
  },
];

export function PresentationMode() {
  const { demoState, startDemo, stopDemo } = useAppStore();
  const [activeStep, setActiveStep] = useState(-1);
  const [elapsed, setElapsed] = useState(0);

  const runDemo = useCallback(() => {
    setActiveStep(0);
    setElapsed(0);

    demoSteps.forEach((_, index) => {
      setTimeout(
        () => setActiveStep(index),
        index * 3000
      );
    });

    setTimeout(() => {
      setActiveStep(-1);
    }, demoSteps.length * 3000 + 1000);
  }, []);

  useEffect(() => {
    if (activeStep >= 0) {
      const interval = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [activeStep]);

  const progress =
    activeStep >= 0
      ? ((activeStep + 1) / demoSteps.length) * 100
      : 0;

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold">Presentation Mode</h2>
          <Badge
            variant={activeStep >= 0 ? "success" : "secondary"}
            className="flex items-center gap-1.5"
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                activeStep >= 0 ? "bg-emerald-500 animate-pulse" : "bg-gray-400"
              )}
            />
            {activeStep >= 0 ? "Playing" : "Ready"}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          {activeStep >= 0 && (
            <span className="text-sm text-muted-foreground font-mono">
              {elapsed}s / {demoSteps.length * 3}s
            </span>
          )}
          <Button
            variant={activeStep >= 0 ? "outline" : "default"}
            size="sm"
            onClick={() => {
              if (activeStep >= 0) {
                setActiveStep(-1);
                setElapsed(0);
              } else {
                runDemo();
              }
            }}
            className="gap-2"
          >
            {activeStep >= 0 ? (
              <>
                <RefreshCw className="h-4 w-4" />
                Reset
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Start Demo
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Progress bar */}
      <Progress value={progress} className="h-2" indicatorClassName="bg-gradient-to-r from-primary to-primary/70" />

      {/* Steps visualization */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {demoSteps.map((step, index) => {
          const isActive = index === activeStep;
          const isPast = index < activeStep;

          return (
            <motion.div
              key={step.id}
              animate={{
                scale: isActive ? 1.05 : 1,
              }}
              transition={{ duration: 0.3 }}
              className={cn(
                "relative overflow-hidden rounded-2xl border p-4 transition-all",
                isActive
                  ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                  : isPast
                  ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20"
                  : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
              )}
            >
              {/* Step number */}
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold mb-2",
                  isActive
                    ? "bg-primary text-white"
                    : isPast
                    ? "bg-emerald-500 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-muted-foreground"
                )}
              >
                {isPast ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  index + 1
                )}
              </div>

              <step.icon
                className={cn(
                  "h-5 w-5 mb-2",
                  isActive
                    ? "text-primary"
                    : isPast
                    ? "text-emerald-500"
                    : "text-muted-foreground"
                )}
              />
              <h4
                className={cn(
                  "text-sm font-semibold",
                  isActive && "text-primary"
                )}
              >
                {step.title}
              </h4>
              <p className="text-xs text-muted-foreground mt-1">
                {step.description}
              </p>

              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/50"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Live preview */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Map preview */}
        <Card>
          <CardContent className="p-0">
            <div className="h-[300px]">
              <MapView
                height="h-full"
                showGeofences={true}
                interactive={false}
              />
            </div>
          </CardContent>
        </Card>

        {/* Live status */}
        <Card>
          <CardContent className="p-4 space-y-4">
            <h3 className="font-semibold">Live Status</h3>

            <AnimatePresence mode="wait">
              {activeStep >= 0 && activeStep < demoSteps.length ? (
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      {React.createElement(demoSteps[activeStep].icon, {
                        className: "h-6 w-6 text-primary",
                      })}
                    </div>
                    <div>
                      <p className="font-semibold">
                        {demoSteps[activeStep].title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {demoSteps[activeStep].description}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-gray-50 dark:bg-gray-800/50 p-3 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Elapsed</span>
                      <span className="font-mono">{elapsed}s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-mono">
                        {Math.round(progress)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Step</span>
                      <span className="font-mono">
                        {activeStep + 1} / {demoSteps.length}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    WebSocket connected • Data streaming
                  </div>
                </motion.div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  <Play className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>Press Start Demo to begin the automated flow</p>
                </div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import React from "react";

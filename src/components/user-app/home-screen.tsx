"use client";

import { motion } from "framer-motion";
import {
  Car,
  Package,
  Box,
  Clock,
  Navigation,
  ChevronRight,
} from "lucide-react";
import { serviceTypes } from "@/lib/mock-data";
import type { ServiceType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { Avatar } from "@/components/ui/avatar";

const iconMap: Record<string, React.ComponentType<any>> = {
  Car,
  Package,
  Box,
  Clock,
};

interface HomeScreenProps {
  onSelectService: (service: ServiceType) => void;
}

export function HomeScreen({ onSelectService }: HomeScreenProps) {
  const { currentUser } = useAppStore();

  return (
    <div className="space-y-5 pt-2">
      {/* User info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar
            fallback={currentUser?.name || "User"}
            size="lg"
          />
          <div>
            <p className="text-sm text-muted-foreground">Good morning,</p>
            <p className="font-semibold">
              {currentUser?.name || "Alex"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1.5 rounded-full">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          GPS Active
        </div>
      </div>

      {/* Where to? input */}
      <div className="rounded-2xl bg-gray-50 dark:bg-gray-900 p-4 space-y-3 border border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center gap-0.5">
            <div className="h-3 w-3 rounded-full bg-primary" />
            <div className="h-6 w-0.5 bg-gray-300" />
            <div className="h-3 w-3 rounded-full bg-gray-400" />
          </div>
          <div className="flex-1 space-y-3">
            <div className="rounded-xl bg-white dark:bg-gray-800 px-4 py-3 text-sm text-muted-foreground">
              Current Location
            </div>
            <div className="rounded-xl bg-white dark:bg-gray-800 px-4 py-3 text-sm text-muted-foreground">
              Where to?
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div>
        <h3 className="text-sm font-semibold mb-3">Choose a service</h3>
        <div className="grid grid-cols-2 gap-3">
          {serviceTypes.map((service) => {
            const Icon = iconMap[service.icon] || Car;
            return (
              <motion.button
                key={service.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectService(service.id)}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 p-4 text-left transition-all hover:border-primary/30 hover:shadow-md bg-white dark:bg-gray-900"
              >
                <div
                  className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${service.color}15` }}
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: service.color }}
                  />
                </div>
                <h4 className="font-semibold text-sm">{service.name}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {service.description}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-medium" style={{ color: service.color }}>
                    {service.price}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ETA {service.eta}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Server,
  Database,
  Globe,
  Shield,
  ArrowDown,
  Smartphone,
  Monitor,
  Cloud,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/app-store";

const layers = [
  {
    title: "Client Layer",
    icon: Smartphone,
    items: ["User Mobile App", "Partner Mobile App", "Admin Web Dashboard"],
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "API Gateway",
    icon: Globe,
    items: ["Load Balancer", "REST API", "WebSocket Server"],
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Service Layer",
    icon: Cpu,
    items: [
      "Tracking Service",
      "Matching Engine",
      "Payment Service",
      "Notification Service",
    ],
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "Data Layer",
    icon: Database,
    items: ["PostgreSQL", "Redis Cache", "PostGIS", "Message Queue"],
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "Infrastructure",
    icon: Cloud,
    items: ["Kubernetes", "Docker", "CI/CD Pipeline", "Monitoring"],
    color: "from-rose-500 to-pink-600",
  },
];

export function ArchitectureSection() {
  const { setShowArchitectureModal } = useAppStore();

  return (
    <section id="architecture" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            System <span className="text-primary">Architecture</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A modern, microservices-based architecture designed for scale,
            reliability, and real-time performance.
          </p>
        </motion.div>

        {/* Architecture visualization */}
        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-primary/10 to-transparent" />

          <div className="space-y-6 lg:space-y-0 lg:relative">
            {layers.map((layer, index) => (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={`lg:flex items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } ${index > 0 ? "lg:mt-8" : ""}`}
              >
                <div
                  className={`lg:w-1/2 ${
                    index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                  }`}
                >
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-white shadow-lg mb-3"
                    style={{
                      background: index === 0
                        ? 'linear-gradient(135deg, #3B82F6, #2563EB)'
                        : index === 1
                        ? 'linear-gradient(135deg, #8B5CF6, #7C3AED)'
                        : index === 2
                        ? 'linear-gradient(135deg, #10B981, #059669)'
                        : index === 3
                        ? 'linear-gradient(135deg, #F59E0B, #D97706)'
                        : 'linear-gradient(135deg, #F43F5E, #E11D48)',
                    }}
                  >
                    <layer.icon className="h-4 w-4" />
                    {layer.title}
                  </div>
                  <div className="hidden lg:block mt-2">
                    {layer.items.map((item) => (
                      <div
                        key={item}
                        className="text-sm text-muted-foreground py-1"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Center node */}
                <div className="hidden lg:flex items-center justify-center w-12 shrink-0">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/25">
                    <span className="text-white text-sm font-bold">
                      {index + 1}
                    </span>
                  </div>
                </div>

                {/* Mobile card */}
                <div className="lg:hidden mt-3 rounded-2xl border border-gray-200/50 bg-white p-5 dark:border-gray-800/50 dark:bg-gray-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <layer.icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="font-semibold">{layer.title}</span>
                  </div>
                  <div className="space-y-1.5">
                    {layer.items.map((item) => (
                      <div
                        key={item}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <div className="h-1 w-1 rounded-full bg-primary/50" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right content for desktop */}
                <div
                  className={`hidden lg:block lg:w-1/2 ${
                    index % 2 === 0 ? "lg:text-left" : "lg:text-right"
                  }`}
                >
                  {index % 2 === 0 ? (
                    <div className="pl-8 border-l-2 border-primary/20">
                      {layer.items.map((item) => (
                        <div
                          key={item}
                          className="text-sm text-muted-foreground py-1"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="pr-8 border-r-2 border-primary/20">
                      {layer.items.map((item) => (
                        <div
                          key={item}
                          className="text-sm text-muted-foreground py-1"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button
            variant="outline"
            onClick={() => setShowArchitectureModal(true)}
          >
            View Detailed Architecture
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Map,
  Zap,
  Shield,
  BarChart3,
  Bell,
  Smartphone,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Map,
    title: "Real-Time GPS Tracking",
    description:
      "Track vehicles with sub-second latency. Our platform processes millions of GPS data points in real-time with 99.9% uptime.",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    icon: Zap,
    title: "Instant Matching",
    description:
      "AI-powered partner matching algorithm assigns the closest available partner in under 2 seconds, reducing wait times by 60%.",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 compliant infrastructure with end-to-end encryption, role-based access control, and comprehensive audit logging.",
    color: "from-emerald-500 to-green-600",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description:
      "Comprehensive dashboards with real-time metrics, heatmaps, earnings reports, and predictive demand forecasting.",
    color: "from-purple-500 to-violet-600",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description:
      "Multi-channel notification system with push, SMS, and email. Keep users and partners informed at every step.",
    color: "from-rose-500 to-pink-600",
    bgColor: "bg-rose-100 dark:bg-rose-900/30",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Apps",
    description:
      "Native mobile apps for users and partners, plus a powerful web dashboard for admin management and monitoring.",
    color: "from-sky-500 to-cyan-600",
    bgColor: "bg-sky-100 dark:bg-sky-900/30",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Enterprise-Grade{" "}
            <span className="text-primary">Features</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build and scale a modern logistics
            platform. Purpose-built for performance and reliability.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-gray-200/50 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:border-primary/20 dark:border-gray-800/50 dark:bg-gray-900"
            >
              <div
                className={cn(
                  "mb-4 flex h-12 w-12 items-center justify-center rounded-xl",
                  feature.bgColor
                )}
              >
                <feature.icon className="h-6 w-6 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
              <div
                className={cn(
                  "absolute bottom-0 left-0 h-1 rounded-full transition-all duration-300 group-hover:w-full",
                  "w-0 bg-gradient-to-r",
                  feature.color
                )}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  RefreshCw,
  Clock,
  Users,
  TrendingUp,
  Award,
  Headphones,
} from "lucide-react";

const stats = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "<2s", label: "Response Time" },
  { value: "150+", label: "Active Partners" },
  { value: "50K+", label: "Trips Completed" },
];

const reasons = [
  {
    icon: RefreshCw,
    title: "Real-Time Sync",
    description: "WebSocket-powered instant updates across all platforms",
  },
  {
    icon: Clock,
    title: "Sub-Second Latency",
    description: "Optimized infrastructure for lightning-fast performance",
  },
  {
    icon: Users,
    title: "Scalable Architecture",
    description: "Handles millions of concurrent users with ease",
  },
  {
    icon: TrendingUp,
    title: "AI-Powered Insights",
    description: "Predictive analytics for demand forecasting",
  },
  {
    icon: Award,
    title: "Enterprise Ready",
    description: "SOC 2 compliant with enterprise-grade security",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated support team with 15-minute response time",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-gray-200/50 bg-white p-6 text-center dark:border-gray-800/50 dark:bg-gray-900"
            >
              <div className="text-3xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Why Choose <span className="text-primary">LiveGPS</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Built by engineers who understand logistics. Trusted by
            enterprises who demand the best.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4 rounded-2xl p-5 transition-all duration-300 hover:bg-white hover:shadow-md dark:hover:bg-gray-900 dark:hover:border-gray-700"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <reason.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">{reason.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

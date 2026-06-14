"use client";

import { motion } from "framer-motion";
import { ArrowRight, Navigation, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Enterprise Real-Time Tracking Platform
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]"
            >
              Real-Time{" "}
              <span className="text-primary">GPS Tracking</span>
              <br />
              Platform for Modern{" "}
              <span className="text-primary">Logistics</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              Track vehicles, manage partners, and deliver exceptional
              experiences with our enterprise-grade real-time tracking
              platform. Built for scale, designed for performance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/demo">
                <Button size="lg" className="group gap-2">
                  <Play className="h-4 w-4" />
                  View Live Demo
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <Link href="/presentation">
                <Button size="lg" variant="outline" className="group gap-2">
                  <Play className="h-4 w-4" />
                  Take the Tour
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <a href="#features">
                <Button variant="ghost" size="lg">
                  Explore Features
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-8 pt-4"
            >
              <div className="flex -space-x-2">
                {["CR", "SK", "MJ", "EC"].map((initials, i) => (
                  <div
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-background text-xs font-medium text-primary"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground">150+</span> active
                partners online
              </div>
            </motion.div>
          </div>

          {/* Right: Animated Map Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl">
              {/* Map placeholder with animated elements */}
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative">
                {/* Grid pattern */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />

                {/* Animated dots representing vehicles */}
                {[
                  { top: "30%", left: "40%", delay: 0 },
                  { top: "50%", left: "60%", delay: 1 },
                  { top: "65%", left: "35%", delay: 2 },
                  { top: "40%", left: "70%", delay: 0.5 },
                  { top: "70%", left: "55%", delay: 1.5 },
                ].map((dot, i) => (
                  <motion.div
                    key={i}
                    className="absolute h-3 w-3 rounded-full bg-primary shadow-lg shadow-primary/50"
                    style={{ top: dot.top, left: dot.left }}
                    animate={{
                      y: [0, -8, 0, 8, 0],
                      x: [0, 5, -5, 3, 0],
                      scale: [1, 1.2, 1, 1.1, 1],
                    }}
                    transition={{
                      duration: 4,
                      delay: dot.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}

                {/* Route line */}
                <svg
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 400 300"
                >
                  <path
                    d="M60,200 C120,180 180,100 240,120 C300,140 320,80 360,60"
                    fill="none"
                    stroke="rgba(59, 130, 246, 0.5)"
                    strokeWidth="2"
                    strokeDasharray="8 4"
                    className="animate-dash"
                  />
                </svg>

                {/* Bottom overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500">
                        <Navigation className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Live Tracking Active</p>
                        <p className="text-xs text-gray-400">
                          12 vehicles • 8 online
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-mono text-emerald-400">
                        ● Online
                      </p>
                      <p className="text-xs text-gray-400">Response: 2.4s</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

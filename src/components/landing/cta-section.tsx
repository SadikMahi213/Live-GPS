"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-blue-600" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Ready to Transform Your
            <br />
            Logistics Operations?
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            See the platform in action. Watch our interactive demo and
            experience the future of real-time tracking.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/demo">
              <Button
                size="xl"
                className="bg-white text-primary hover:bg-white/90 shadow-xl gap-2"
              >
                <Play className="h-5 w-5" />
                Launch Interactive Demo
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button
                size="xl"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Explore User App
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

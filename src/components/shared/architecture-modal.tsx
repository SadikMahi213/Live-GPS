"use client";

import { Dialog } from "@/components/ui/dialog";
import { useAppStore } from "@/store/app-store";
import {
  Server,
  Database,
  Globe,
  Shield,
  Cpu,
  Cloud,
  Smartphone,
  Monitor,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

const architectureLayers = [
  {
    title: "Presentation Layer",
    items: [
      "User Mobile App (React Native)",
      "Partner Mobile App (React Native)",
      "Admin Dashboard (Next.js)",
    ],
    icon: Monitor,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "API Gateway",
    items: [
      "Nginx Load Balancer",
      "REST API (Node.js/Express)",
      "WebSocket Server (Socket.io)",
      "Rate Limiting",
    ],
    icon: Globe,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Microservices",
    items: [
      "Tracking Service",
      "Matching Engine",
      "Payment Service",
      "Notification Service",
      "User Service",
      "Analytics Service",
    ],
    icon: Cpu,
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "Data Layer",
    items: [
      "PostgreSQL (Primary DB)",
      "Redis (Cache & Pub/Sub)",
      "PostGIS (Spatial Queries)",
      "RabbitMQ (Message Queue)",
      "Elasticsearch (Search)",
    ],
    icon: Database,
    color: "from-amber-500 to-orange-600",
  },
  {
    title: "Infrastructure",
    items: [
      "Kubernetes (Orchestration)",
      "Docker (Containerization)",
      "AWS/Azure/GCP Cloud",
      "Prometheus + Grafana (Monitoring)",
      "GitHub Actions (CI/CD)",
    ],
    icon: Cloud,
    color: "from-rose-500 to-pink-600",
  },
];

export function ArchitectureModal() {
  const { showArchitectureModal, setShowArchitectureModal } = useAppStore();

  return (
    <Dialog
      open={showArchitectureModal}
      onClose={() => setShowArchitectureModal(false)}
      title="System Architecture"
      description="Enterprise-grade microservices architecture"
      className="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Flow diagram */}
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/20 to-transparent hidden md:block" />

          {architectureLayers.map((layer, i) => (
            <div key={layer.title} className="relative flex items-start gap-4 pb-8">
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-lg"
              >
                <div className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg",
                  i === 0 ? "bg-blue-500" :
                  i === 1 ? "bg-violet-500" :
                  i === 2 ? "bg-emerald-500" :
                  i === 3 ? "bg-amber-500" :
                  "bg-rose-500"
                )}>
                  <layer.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-base">{layer.title}</h4>
                <ul className="mt-2 space-y-1.5">
                  {layer.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Data flow description */}
        <div className="rounded-2xl bg-gray-50 dark:bg-gray-800/50 p-5">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <ArrowRight className="h-4 w-4 text-primary" />
            Data Flow
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            User/Partner apps connect via WebSocket for real-time updates. REST API handles
            CRUD operations. Tracking service processes GPS data through PostGIS for spatial
            queries. Redis caches active trip data and enables pub/sub between services.
            Messages are queued via RabbitMQ for async processing. All services are containerized
            and orchestrated through Kubernetes with auto-scaling.
          </p>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {[
            "Next.js", "TypeScript", "Node.js", "PostgreSQL",
            "PostGIS", "Redis", "RabbitMQ", "Docker",
            "Kubernetes", "WebSocket", "REST", "GraphQL",
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Dialog>
  );
}

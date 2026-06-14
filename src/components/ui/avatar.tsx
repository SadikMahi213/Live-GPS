import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  fallback: string;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  status?: "online" | "offline" | "busy";
}

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-xl",
};

const statusColors = {
  online: "bg-emerald-500",
  offline: "bg-gray-400",
  busy: "bg-amber-500",
};

export function Avatar({
  src,
  fallback,
  className,
  size = "md",
  status,
}: AvatarProps) {
  const initials = fallback
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="relative inline-flex">
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 font-medium text-primary dark:from-primary/30 dark:to-primary/20",
          sizeClasses[size],
          className
        )}
      >
        {src ? (
          <img
            src={src}
            alt={fallback}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          initials
        )}
      </div>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white dark:border-gray-900",
            statusColors[status]
          )}
        />
      )}
    </div>
  );
}

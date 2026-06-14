"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  side?: "left" | "right";
  className?: string;
}

export function Sheet({
  open,
  onClose,
  children,
  title,
  side = "right",
  className,
}: SheetProps) {
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          "fixed inset-y-0 flex max-w-full",
          side === "right" ? "right-0" : "left-0"
        )}
      >
        <div
          className={cn(
            "w-screen max-w-md bg-white shadow-2xl dark:bg-gray-900",
            "animate-in slide-in-from-right duration-300",
            className
          )}
        >
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-800">
            {title && (
              <h2 className="text-lg font-semibold">{title}</h2>
            )}
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ml-auto"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="overflow-y-auto h-[calc(100%-65px)]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

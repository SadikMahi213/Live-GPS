"use client";

import { cn } from "@/lib/utils";
import { ChevronLeft, Wifi, Battery, Signal } from "lucide-react";
import { formatTime } from "@/lib/utils";
import { useState, useEffect } from "react";

interface MobileFrameProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  className?: string;
  rightAction?: React.ReactNode;
}

export function MobileFrame({
  children,
  title,
  showBack = false,
  onBack,
  className,
  rightAction,
}: MobileFrameProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[380px] overflow-hidden rounded-[3rem] border-4 border-gray-900 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-950",
        "h-[700px] flex flex-col",
        className
      )}
    >
      {/* Status Bar */}
      <div className="flex items-center justify-between px-8 pt-3 pb-1 text-[11px] font-semibold text-gray-900 dark:text-gray-100">
        <span>{formatTime(currentTime)}</span>
        <div className="flex items-center gap-1">
          <Signal className="h-3 w-3" />
          <Wifi className="h-3 w-3" />
          <div className="flex items-center gap-0.5">
            <Battery className="h-3.5 w-3.5" />
            <span className="text-[9px]">92%</span>
          </div>
        </div>
      </div>

      {/* Notch */}
      <div className="mx-auto w-32 h-6 bg-gray-900 rounded-b-2xl -mt-1 mb-1" />

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="w-8">
          {showBack && (
            <button
              onClick={onBack}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
        </div>
        {title && (
          <h2 className="text-sm font-semibold">{title}</h2>
        )}
        <div className="w-8 flex justify-end">
          {rightAction}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">{children}</div>

      {/* Home Indicator */}
      <div className="flex justify-center pb-2">
        <div className="h-1 w-32 rounded-full bg-gray-300 dark:bg-gray-700" />
      </div>
    </div>
  );
}

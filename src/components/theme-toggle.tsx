"use client";

import { Moon, Sun } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useAppStore();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={cn(
        "relative flex h-9 w-16 items-center rounded-full p-1 transition-colors duration-300",
        theme === "dark"
          ? "bg-gray-800 border border-gray-700"
          : "bg-amber-100 border border-amber-200",
        className
      )}
      aria-label="Toggle theme"
    >
      <motion.div
        className={cn(
          "absolute left-1 flex h-7 w-7 items-center justify-center rounded-full shadow-md",
          theme === "dark"
            ? "bg-gray-700"
            : "bg-white"
        )}
        animate={{
          x: theme === "dark" ? 28 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25,
        }}
      >
        {theme === "dark" ? (
          <Moon className="h-3.5 w-3.5 text-blue-400" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-amber-500" />
        )}
      </motion.div>
    </button>
  );
}

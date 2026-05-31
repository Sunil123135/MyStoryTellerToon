"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TabsProps {
  tabs: { id: string; label: string }[];
  value: string;
  onValueChange: (id: string) => void;
  className?: string;
}

/** Accessible segmented tab control (keyboard arrow navigation). */
export function Tabs({ tabs, value, onValueChange, className }: TabsProps) {
  function onKey(e: React.KeyboardEvent, idx: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next = (idx + dir + tabs.length) % tabs.length;
    onValueChange(tabs[next].id);
  }
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex gap-1 rounded-full border border-white/10 bg-surface/60 p-1 backdrop-blur",
        className,
      )}
    >
      {tabs.map((t, i) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(e) => onKey(e, i)}
            onClick={() => onValueChange(t.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all",
              active
                ? "bg-accent text-accent-ink shadow-glow"
                : "text-muted hover:text-ink",
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

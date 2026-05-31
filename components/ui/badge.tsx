import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "default" | "accent" | "outline" | "success";

const tones: Record<Tone, string> = {
  default: "bg-white/5 text-muted border border-white/10",
  accent: "bg-accent/15 text-accent border border-accent/30",
  outline: "border border-white/15 text-ink",
  success: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
};

export function Badge({
  className,
  tone = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-tight",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

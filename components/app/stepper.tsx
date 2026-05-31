import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Step {
  id: string;
  label: string;
  code?: string;
}

/**
 * Stepper — the 8-stage pipeline rail. Each stage is independently re-runnable
 * in the editor; `current` highlights the active stage.
 */
export function Stepper({
  steps,
  current,
  className,
}: {
  steps: Step[];
  current: number;
  className?: string;
}) {
  return (
    <ol className={cn("flex flex-wrap items-center gap-1", className)}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={s.id} className="flex items-center">
            <div
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                active && "border-accent/50 bg-accent/15 text-accent",
                done && "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
                !active && !done && "border-white/10 text-faint",
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-full text-[0.65rem]",
                  active && "bg-accent text-accent-ink",
                  done && "bg-emerald-500 text-black",
                  !active && !done && "bg-white/5",
                )}
              >
                {done ? <Check size={12} /> : s.code ?? i + 1}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </div>
            {i < steps.length - 1 && (
              <span className="mx-1 h-px w-3 bg-white/10" aria-hidden />
            )}
          </li>
        );
      })}
    </ol>
  );
}

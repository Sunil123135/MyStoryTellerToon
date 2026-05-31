import { RefreshCw, Film, Clock, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Shot } from "@/lib/sample-data";

const statusMeta: Record<
  Shot["status"],
  { label: string; cls: string; icon: React.ReactNode }
> = {
  ready: {
    label: "Ready",
    cls: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
    icon: <Film size={12} />,
  },
  rendering: {
    label: "Rendering",
    cls: "text-accent border-accent/30 bg-accent/10",
    icon: <Loader2 size={12} className="animate-spin" />,
  },
  queued: {
    label: "Queued",
    cls: "text-amber-200 border-amber-400/30 bg-amber-400/10",
    icon: <Clock size={12} />,
  },
  draft: {
    label: "Draft",
    cls: "text-faint border-white/10 bg-white/5",
    icon: <Clock size={12} />,
  },
};

/** ShotCard — one shot in the storyboard grid. Re-runnable in isolation. */
export function ShotCard({ shot }: { shot: Shot }) {
  const m = statusMeta[shot.status];
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/60">
      {/* keyframe placeholder — gradient stands in for generated still */}
      <div className="relative aspect-video overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, hsl(${18 + shot.shot * 8} 70% 22%), hsl(${24 + shot.scene * 10} 40% 10%))`,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_-10%,rgba(255,255,255,0.16),transparent)]" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-md bg-black/40 px-2 py-1 font-mono text-[0.65rem] text-white/80 backdrop-blur">
            S{shot.scene}·{shot.shot}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[0.65rem] backdrop-blur",
              m.cls,
            )}
          >
            {m.icon}
            {m.label}
          </span>
        </div>
        <span className="absolute bottom-3 right-3 rounded-md bg-black/40 px-2 py-1 font-mono text-[0.65rem] text-white/80 backdrop-blur">
          {shot.durationSec}s
        </span>
        <button className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-ink">
            <RefreshCw size={14} /> Regenerate shot
          </span>
        </button>
      </div>
      <div className="p-4">
        <h4 className="font-display text-[0.95rem] text-ink">{shot.title}</h4>
        <p className="mt-1 line-clamp-2 text-sm text-muted">“{shot.vo}”</p>
        <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-wider text-faint">
          {shot.camera}
        </p>
      </div>
    </div>
  );
}

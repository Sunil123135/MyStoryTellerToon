import { Music, Mic, Captions } from "lucide-react";
import type { Shot } from "@/lib/sample-data";

/**
 * Timeline — assembly view aligning clips to the voiceover. Widths are
 * proportional to each shot's duration; tracks mirror the C7 assembly plan.
 */
export function Timeline({ shots }: { shots: Shot[] }) {
  const total = shots.reduce((a, s) => a + s.durationSec, 0);
  return (
    <div className="rounded-2xl border border-white/10 bg-surface/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-faint">
          Timeline · {total}s
        </span>
        <span className="font-mono text-xs text-faint">16:9 · 1080p</span>
      </div>

      <Track label="Video" icon={<span className="text-accent">▦</span>}>
        {shots.map((s) => (
          <div
            key={s.id}
            className="flex h-12 min-w-0 items-center justify-center rounded-md border border-white/10 bg-gradient-to-br from-accent/25 to-accent/5 px-2 text-[0.65rem] text-white/80"
            style={{ flexGrow: s.durationSec, flexBasis: 0 }}
            title={s.title}
          >
            <span className="truncate">S{s.scene}·{s.shot}</span>
          </div>
        ))}
      </Track>

      <Track label="Voice" icon={<Mic size={12} />}>
        <div className="flex h-8 w-full items-center gap-0.5 rounded-md bg-white/5 px-2">
          {Array.from({ length: 56 }).map((_, i) => (
            <span
              key={i}
              className="w-full rounded-full bg-accent/50"
              style={{ height: `${20 + Math.abs(Math.sin(i * 0.7)) * 60}%` }}
            />
          ))}
        </div>
      </Track>

      <Track label="Music" icon={<Music size={12} />}>
        <div className="h-8 w-full rounded-md bg-gradient-to-r from-emerald-500/20 via-emerald-400/10 to-transparent" />
      </Track>

      <Track label="Captions" icon={<Captions size={12} />}>
        <div className="flex h-8 w-full items-center gap-1 overflow-hidden rounded-md bg-white/5 px-2">
          {shots.map((s) => (
            <span
              key={s.id}
              className="truncate rounded bg-white/10 px-2 py-0.5 text-[0.6rem] text-white/70"
              style={{ flexGrow: s.durationSec, flexBasis: 0 }}
            >
              {s.vo.slice(0, 22)}…
            </span>
          ))}
        </div>
      </Track>
    </div>
  );
}

function Track({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-2 flex items-center gap-3">
      <span className="flex w-20 shrink-0 items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-wider text-faint">
        {icon}
        {label}
      </span>
      <div className="flex w-full gap-1">{children}</div>
    </div>
  );
}

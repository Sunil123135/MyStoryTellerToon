import Link from "next/link";
import {
  Plus, Sparkles, Presentation, Palette, MoreHorizontal,
  TrendingUp, Film, Users, Globe,
} from "lucide-react";
import { AppShell } from "@/components/app/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SAMPLE_PROJECTS, SAMPLE_CHARACTERS } from "@/lib/sample-data";

const STATS = [
  { label: "Stories created", value: "12", icon: Film, delta: "+3 this month" },
  { label: "Characters locked", value: "5", icon: Users, delta: "reused 45×" },
  { label: "Languages used", value: "7", icon: Globe, delta: "of 40" },
  { label: "Credits this cycle", value: "962", icon: TrendingUp, delta: "of 1,000" },
];

const studioIcon = { story: Sparkles, presenter: Presentation, brand: Palette };

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      {/* Quick start */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { href: "/studio/story", icon: Sparkles, name: "New story", desc: "Idea or script → film" },
          { href: "/studio/presenter", icon: Presentation, name: "From a deck", desc: "PPTX / PDF / outline" },
          { href: "/studio/brand", icon: Palette, name: "Brand story", desc: "On-brand, any aspect" },
        ].map((q) => (
          <Link
            key={q.name}
            href={q.href}
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-surface/50 p-5 transition-all hover:-translate-y-0.5 hover:border-accent/30"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-ink">
              <q.icon size={22} />
            </span>
            <div>
              <p className="font-display text-lg">{q.name}</p>
              <p className="text-sm text-muted">{q.desc}</p>
            </div>
            <Plus size={18} className="ml-auto text-faint" />
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-surface/40 p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">{s.label}</span>
              <s.icon size={16} className="text-accent" />
            </div>
            <p className="mt-3 font-display text-3xl">{s.value}</p>
            <p className="mt-1 text-xs text-faint">{s.delta}</p>
          </div>
        ))}
      </div>

      {/* Projects + characters */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl">Recent projects</h2>
            <Button href="/studio/story" size="sm" variant="secondary">
              <Plus size={15} /> New
            </Button>
          </div>
          <div className="space-y-3">
            {SAMPLE_PROJECTS.map((p) => {
              const Icon = studioIcon[p.studio];
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-surface/40 p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{p.title}</p>
                    <p className="text-sm text-faint">
                      {p.template} · {p.language} · {p.aspect} · {p.updated}
                    </p>
                  </div>
                  <Badge
                    tone={
                      p.status.includes("Ready")
                        ? "success"
                        : p.status.includes("Rendering")
                          ? "accent"
                          : "default"
                    }
                    className="hidden sm:inline-flex"
                  >
                    {p.status}
                  </Badge>
                  <button className="text-faint hover:text-ink" aria-label="More">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl">Character library</h2>
            <Badge tone="outline">Identity locked</Badge>
          </div>
          <div className="space-y-3">
            {SAMPLE_CHARACTERS.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl border border-white/10 bg-surface/40 p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium">{c.name}</p>
                  <Badge tone={c.consent ? "success" : "default"}>
                    {c.source === "photo"
                      ? c.consent
                        ? "Photo · consent ✓"
                        : "Photo"
                      : "Text"}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-muted">{c.descriptor}</p>
                <p className="mt-2 font-mono text-xs text-faint">
                  Used in {c.shots} shots
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

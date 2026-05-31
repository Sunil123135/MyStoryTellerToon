"use client";

import * as React from "react";
import {
  Upload, FileText, UserSquare2, ShieldCheck, Link2, Eye,
  Play, Wand2, ChevronRight,
} from "lucide-react";
import { AppShell } from "@/components/app/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditBadge } from "@/components/app/credit-badge";
import { CREDIT_COSTS } from "@/lib/plans";

const SLIDES = [
  { n: 1, title: "The problem", vo: "Decks don't hold attention. Stories do." },
  { n: 2, title: "Our solution", vo: "Upload slides — get a narrated film per section." },
  { n: 3, title: "How it works", vo: "Three steps: import, narrate, share." },
  { n: 4, title: "Proof", vo: "3× more completed views than a static deck." },
  { n: 5, title: "Call to action", vo: "Start free. Your first story is on us." },
];

const PRESENTERS = ["Stock · Ava", "Stock · Marcus", "Stock · Lin", "Your photo"];

export default function PresenterStudioPage() {
  const [presenter, setPresenter] = React.useState(0);
  const credits = 962;
  return (
    <AppShell title="Presenter Studio" credits={credits}>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        {/* Left: import + slides */}
        <section className="space-y-6">
          <div className="rounded-2xl border border-dashed border-white/20 bg-surface/40 p-8 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">
              <Upload size={24} />
            </span>
            <h2 className="mt-4 font-display text-xl">
              Drop a deck or outline
            </h2>
            <p className="mt-1 text-sm text-muted">
              PPTX, PDF or pasted outline — we build a narrated, animated story
              per slide.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button size="sm">
                <FileText size={15} /> Upload PPTX / PDF
              </Button>
              <Button size="sm" variant="secondary">
                Paste outline
              </Button>
            </div>
            <p className="mt-3 font-mono text-[0.65rem] text-faint">
              Example loaded: “Q2 Platform Deck” · 5 slides
            </p>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg">Slide → story</h3>
              <Badge tone="accent">Auto-narrated</Badge>
            </div>
            <div className="space-y-3">
              {SLIDES.map((s) => (
                <div
                  key={s.n}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-surface/40 p-4"
                >
                  <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-accent/30 to-transparent">
                    <span className="absolute left-1.5 top-1.5 font-mono text-[0.6rem] text-white/70">
                      {String(s.n).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{s.title}</p>
                    <p className="truncate text-sm text-muted">“{s.vo}”</p>
                  </div>
                  <ChevronRight size={18} className="text-faint" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right: presenter avatar + share */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <h3 className="flex items-center gap-2 font-display text-lg">
              <UserSquare2 size={18} className="text-accent" /> Presenter avatar
            </h3>
            <p className="mt-1 text-sm text-muted">
              A consistent presenter narrates with lip-sync.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {PRESENTERS.map((p, i) => (
                <button
                  key={p}
                  onClick={() => setPresenter(i)}
                  className={`rounded-xl border p-3 text-left text-xs transition-colors ${
                    presenter === i
                      ? "border-accent/50 bg-accent/10 text-accent"
                      : "border-white/10 text-muted hover:border-white/25"
                  }`}
                >
                  <span className="mb-2 block aspect-square rounded-lg bg-gradient-to-br from-white/10 to-transparent" />
                  {p}
                </button>
              ))}
            </div>

            {presenter === 3 && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-200">
                <ShieldCheck size={15} className="mt-0.5 shrink-0" />
                Real-person likeness requires a stored consent record before any
                render.
              </div>
            )}

            <Button className="mt-4 w-full">
              <Wand2 size={15} /> Generate narrated film
            </Button>
            <div className="mt-3 flex items-center justify-between text-xs text-faint">
              <span>Per lip-synced line</span>
              <CreditBadge balance={credits} cost={CREDIT_COSTS.lipSyncLine} />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <h3 className="flex items-center gap-2 font-display text-lg">
              <Link2 size={18} className="text-accent" /> Shareable link
            </h3>
            <p className="mt-1 text-sm text-muted">
              Interactive player with chapters + view tracking.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 bg-bg/50 px-3 py-2 font-mono text-xs text-muted">
              <span className="truncate">mystory.toon/s/q2-platform</span>
              <button className="ml-auto text-accent">Copy</button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-bg/40 p-3">
                <p className="flex items-center gap-1 text-xs text-faint">
                  <Eye size={12} /> Views
                </p>
                <p className="mt-1 font-display text-2xl">1,284</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-bg/40 p-3">
                <p className="flex items-center gap-1 text-xs text-faint">
                  <Play size={12} /> Avg. watched
                </p>
                <p className="mt-1 font-display text-2xl">86%</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

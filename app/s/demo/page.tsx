import type { Metadata } from "next";
import Link from "next/link";
import { Play, Clapperboard, Captions, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SAMPLE_SHOTS } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Sample story — Seed round pitch",
  description:
    "A 90-second narrated pitch made with My Story Teller Toon. Watch the sample, then make your own.",
};

const CHAPTERS = [
  { t: "0:00", title: "Cold open — the problem" },
  { t: "0:11", title: "The stakes" },
  { t: "0:18", title: "Meet the solution" },
  { t: "0:31", title: "Consistent cast" },
  { t: "0:37", title: "The payoff & CTA" },
];

export default function SharePage() {
  return (
    <main className="min-h-screen">
      {/* lightweight header (no app chrome — public + fast) */}
      <header className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-ink">
            <Clapperboard size={16} />
          </span>
          <span className="font-display">My Story Teller Toon</span>
        </Link>
        <Button href="/login" size="sm">
          Make your own
        </Button>
      </header>

      <div className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_320px]">
        {/* Player */}
        <div>
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#3a1d0c,#0b0b0f)]" />
            <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(255,122,38,0.3),transparent)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-accent-ink shadow-glow transition-transform hover:scale-105">
                <Play size={30} className="ml-1.5 fill-current" />
              </button>
            </div>
            {/* caption */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 rounded-lg bg-black/60 px-4 py-2 text-center text-sm text-white backdrop-blur">
              “Every founder has ninety seconds to make an investor care.”
            </div>
            {/* scrubber */}
            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="flex gap-1">
                {SAMPLE_SHOTS.map((s, i) => (
                  <span
                    key={s.id}
                    className="h-1.5 rounded-full bg-white/30 first:bg-accent"
                    style={{ flexGrow: s.durationSec }}
                    aria-hidden
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl">Seed round — 90-second pitch</h1>
              <p className="text-sm text-muted">
                Made with Story Studio · Pitch template · 16:9
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge tone="outline">
                <Captions size={12} /> Captions
              </Badge>
              <Badge tone="accent">1080p</Badge>
            </div>
          </div>
        </div>

        {/* Chapters + CTA */}
        <aside className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <h2 className="font-display text-lg">Chapters</h2>
            <ul className="mt-3 space-y-1">
              {CHAPTERS.map((c) => (
                <li
                  key={c.t}
                  className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-white/5"
                >
                  <span className="font-mono text-xs text-accent">{c.t}</span>
                  <span className="text-muted">{c.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="aurora rounded-2xl border border-accent/20 p-6 text-center">
            <h2 className="font-display text-xl">Your story, in minutes.</h2>
            <p className="mt-2 text-sm text-muted">
              Paste an idea or a deck and get a cinematic narrated film.
            </p>
            <Button href="/login" className="mt-4 w-full">
              Start free <ArrowRight size={16} />
            </Button>
          </div>
        </aside>
      </div>
    </main>
  );
}

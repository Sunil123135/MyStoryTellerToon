import Link from "next/link";
import {
  ArrowRight, Sparkles, Users, Palette, Presentation, Globe,
  Wand2, ShieldCheck, Layers, Play, Quote,
} from "lucide-react";
import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PIPELINE_STAGES, GALLERY } from "@/lib/sample-data";

const STUDIOS = [
  {
    icon: Sparkles,
    name: "Story Studio",
    desc: "An idea or pasted script becomes a multi-scene narrated film. Built-in arcs for pitches, demos, case studies and explainers.",
    href: "/studio/story",
  },
  {
    icon: Presentation,
    name: "Presenter Studio",
    desc: "Drop a deck or outline and get a narrated story per slide — with an animated presenter avatar that lip-syncs your script.",
    href: "/studio/presenter",
  },
  {
    icon: Palette,
    name: "Brand Studio",
    desc: "Your logo, palette, fonts and spokesperson auto-applied to every shot. CTA end-cards and one-click export to every aspect ratio.",
    href: "/studio/brand",
  },
];

const FEATURES = [
  { icon: Users, title: "Consistent characters", body: "Identity is locked from a reference and injected into every shot — the same face, every frame. No mid-film drift." },
  { icon: Globe, title: "40 languages", body: "Multilingual voiceover with natural pacing, captions on by default, and optional voice cloning on Pro." },
  { icon: Wand2, title: "Edit anything, re-run one shot", body: "Swap a character, voice or line and regenerate a single shot — never rebuild the whole film." },
  { icon: ShieldCheck, title: "Trust by design", body: "Credit cost shown before every render, failed renders refunded, consent required for real-person likeness." },
];

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        {/* ---------------- HERO ---------------- */}
        <section className="aurora relative overflow-hidden pt-[140px] pb-24 md:pt-[180px]">
          <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Reveal>
                <Badge tone="accent" className="mb-6">
                  <Sparkles size={13} /> Editorial Cinematic storytelling
                </Badge>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] tracking-tightest">
                  Turn an idea, a deck,
                  <br />
                  or a script into a
                  <span className="text-gradient"> cinematic story.</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  My Story Teller Toon is the storytelling studio for presenters
                  and solution creators — narrated story-videos with consistent
                  characters and on-brand visuals. From blank page to shareable
                  film in your first sitting.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Button href="/login" size="lg">
                    Start free — 40 credits <ArrowRight size={18} />
                  </Button>
                  <Button href="/s/demo" size="lg" variant="outline">
                    <Play size={16} /> Watch a sample story
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={320}>
                <p className="mt-5 font-mono text-xs uppercase tracking-wider text-faint">
                  No credit card · Trial limits stated up front · Cancel anytime
                </p>
              </Reveal>
            </div>

            {/* Hero stage mock */}
            <Reveal delay={200}>
              <div className="relative">
                <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent/10 blur-3xl" />
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-surface/70 shadow-volumetric backdrop-blur">
                  <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    <span className="ml-3 font-mono text-[0.7rem] text-faint">
                      story-studio · pitch.mp4
                    </span>
                  </div>
                  <div className="relative aspect-video">
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,#3a1d0c,#0b0b0f)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(255,122,38,0.35),transparent)]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-ink shadow-glow animate-float">
                        <Play size={24} className="ml-1 fill-current" />
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 flex gap-1 p-3">
                      {[10, 7, 9, 6, 8].map((w, i) => (
                        <span
                          key={i}
                          className="h-1.5 rounded-full bg-white/30"
                          style={{ flexGrow: w }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-px bg-white/5">
                    {["S1·1", "S1·2", "S2·1"].map((s) => (
                      <div key={s} className="bg-surface px-3 py-3">
                        <div className="mb-2 aspect-video rounded-md bg-gradient-to-br from-accent/30 to-transparent" />
                        <span className="font-mono text-[0.6rem] text-faint">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* ICP marquee */}
          <div className="relative mt-20 overflow-hidden border-y border-white/5 py-5">
            <div className="flex w-max animate-marquee gap-12 pr-12">
              {[...Array(2)].flatMap((_, k) =>
                [
                  "Founders pitching", "Solution engineers", "Product marketers",
                  "Consultants", "Educators", "Creators", "Pre-sales teams",
                ].map((t) => (
                  <span
                    key={`${k}-${t}`}
                    className="flex items-center gap-3 font-display text-lg text-faint"
                  >
                    {t} <span className="text-accent">✦</span>
                  </span>
                )),
              )}
            </div>
          </div>
        </section>

        {/* ---------------- STUDIOS ---------------- */}
        <section id="studios" className="container-x py-24">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">One engine · three studios</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight">
              Same cinematic pipeline, tuned to how you tell stories.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {STUDIOS.map((s, i) => (
              <Reveal key={s.name} delay={i * 90}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-surface/50 p-7 transition-all hover:-translate-y-1 hover:border-accent/30"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <s.icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl">{s.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {s.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent">
                    Open studio
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- HOW IT WORKS ---------------- */}
        <section id="how" className="relative border-y border-white/5 bg-surface/30 py-24">
          <div className="container-x">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">The pipeline</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight">
                Eight stages. Every one editable and re-runnable.
              </h2>
              <p className="mt-4 text-muted">
                Idea → script → storyboard → characters → keyframes → motion →
                voice &amp; music → assembly. Style stays locked across the whole
                film; identity stays consistent across every shot.
              </p>
            </Reveal>
            <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PIPELINE_STAGES.map((stage, i) => (
                <Reveal key={stage.id} delay={(i % 4) * 70}>
                  <div className="group relative h-full rounded-2xl border border-white/10 bg-bg/40 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-accent">
                        {stage.code}
                      </span>
                      <span className="font-display text-3xl text-white/10 transition-colors group-hover:text-accent/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg">{stage.label}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- FEATURES ---------------- */}
        <section className="container-x py-24">
          <div className="grid gap-5 md:grid-cols-2">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 90}>
                <div className="flex gap-5 rounded-2xl border border-white/10 bg-surface/40 p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <f.icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {f.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- GALLERY ---------------- */}
        <section className="container-x py-12 pb-24">
          <Reveal className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Made with My Story Teller Toon</p>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.5vw,2.8rem)]">
                Every published story markets the next one.
              </h2>
            </div>
            <Link
              href="/s/demo"
              className="hidden shrink-0 items-center gap-1.5 text-sm text-accent md:inline-flex"
            >
              View gallery <ArrowRight size={15} />
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {GALLERY.map((g, i) => (
              <Reveal key={g.id} delay={(i % 3) * 80}>
                <Link
                  href="/s/demo"
                  className="group relative block overflow-hidden rounded-2xl border border-white/10"
                >
                  <div
                    className="aspect-video"
                    style={{
                      background: `linear-gradient(135deg, hsl(${g.hue} 75% 24%), #0b0b0f)`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                    <div>
                      <p className="font-display text-sm text-white">{g.title}</p>
                      <p className="font-mono text-[0.65rem] text-white/60">
                        {g.template} · {g.aspect}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <Play size={14} className="ml-0.5 fill-current" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- QUOTE ---------------- */}
        <section className="container-x py-12">
          <Reveal>
            <figure className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-surface/40 p-10 text-center">
              <Quote className="mx-auto mb-5 text-accent" />
              <blockquote className="font-display text-2xl leading-snug md:text-3xl">
                “Our seed pitch went from a static deck to a 90-second film in an
                afternoon. The character was identical in every shot — it just
                looked like a real studio made it.”
              </blockquote>
              <figcaption className="mt-6 text-sm text-muted">
                Maya R. — Founder, early-stage fintech
              </figcaption>
            </figure>
          </Reveal>
        </section>

        {/* ---------------- FINAL CTA ---------------- */}
        <section className="container-x py-24">
          <Reveal>
            <div className="aurora relative overflow-hidden rounded-[2rem] border border-accent/20 p-12 text-center md:p-20">
              <Layers className="mx-auto mb-6 text-accent" size={28} />
              <h2 className="mx-auto max-w-2xl font-display text-[clamp(2rem,4.5vw,3.6rem)] leading-tight">
                Your first shareable story is 40 credits away.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-muted">
                Sign in, paste an idea or a deck, and watch it become a cinematic
                narrated film. No watermark games. No “unlimited” traps.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Button href="/login" size="lg">
                  Start free <ArrowRight size={18} />
                </Button>
                <Button href="/pricing" size="lg" variant="outline">
                  See pricing
                </Button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

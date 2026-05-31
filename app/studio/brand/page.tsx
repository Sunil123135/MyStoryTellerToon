"use client";

import * as React from "react";
import {
  Palette, Type, Bot, Megaphone, Download, Check, Upload,
} from "lucide-react";
import { AppShell } from "@/components/app/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PALETTE = ["#FF7A26", "#0B0B0F", "#F5F3EE", "#1C7C6B", "#E4B363"];
const ASPECTS = [
  { id: "16:9", label: "Landscape 16:9", w: "w-full" },
  { id: "9:16", label: "Story 9:16", w: "w-1/3" },
  { id: "1:1", label: "Square 1:1", w: "w-1/2" },
  { id: "4:5", label: "Portrait 4:5", w: "w-2/5" },
];

export default function BrandStudioPage() {
  const [tone, setTone] = React.useState("Confident");
  return (
    <AppShell title="Brand Studio">
      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        {/* Brand kit */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl">Brand kit</h2>
            <Badge tone="accent">Auto-applied to every shot</Badge>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <h3 className="flex items-center gap-2 text-sm text-muted">
              <Upload size={15} /> Logo
            </h3>
            <div className="mt-3 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent text-accent-ink">
                <span className="font-display text-2xl">M</span>
              </div>
              <Button variant="secondary" size="sm">
                Replace logo
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <h3 className="flex items-center gap-2 text-sm text-muted">
              <Palette size={15} /> Palette
            </h3>
            <div className="mt-3 flex gap-2">
              {PALETTE.map((c) => (
                <div key={c} className="flex-1">
                  <div
                    className="h-12 rounded-lg border border-white/10"
                    style={{ background: c }}
                  />
                  <p className="mt-1 text-center font-mono text-[0.6rem] text-faint">
                    {c}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
              <h3 className="flex items-center gap-2 text-sm text-muted">
                <Type size={15} /> Fonts
              </h3>
              <p className="mt-3 font-display text-2xl">Fraunces</p>
              <p className="text-sm text-muted">Hanken Grotesk · body</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
              <h3 className="flex items-center gap-2 text-sm text-muted">
                <Bot size={15} /> Spokes-mascot
              </h3>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-accent">
                  ⚡
                </span>
                <span className="text-sm">“Bolt” · amber robot</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <h3 className="flex items-center gap-2 text-sm text-muted">
              <Megaphone size={15} /> Tone of voice
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Confident", "Playful", "Authoritative", "Warm", "Bold"].map(
                (t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                      tone === t
                        ? "border-accent/50 bg-accent/10 text-accent"
                        : "border-white/10 text-muted hover:border-white/25"
                    }`}
                  >
                    {t}
                  </button>
                ),
              )}
            </div>
          </div>
        </section>

        {/* Preview + batch export */}
        <section className="space-y-5">
          <h2 className="font-display text-xl">CTA end-card &amp; batch export</h2>

          <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#3a1d0c,#0b0b0f)]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-ink">
                <span className="font-display text-xl">M</span>
              </span>
              <p className="font-display text-2xl text-white">
                Ready to tell your story?
              </p>
              <p className="mt-1 text-sm text-white/60">mystorytellertoon.com</p>
              <span className="mt-4 rounded-full bg-accent px-4 py-2 text-xs font-medium text-accent-ink">
                Start free →
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <h3 className="text-sm text-muted">Batch export to every aspect</h3>
            <div className="mt-4 space-y-3">
              {ASPECTS.map((a) => (
                <div key={a.id} className="flex items-center gap-3">
                  <div className="flex h-8 w-14 items-center justify-center rounded border border-white/10 bg-bg/50">
                    <div
                      className={`h-4 rounded-sm bg-accent/40 ${a.w}`}
                      style={{ maxWidth: "85%" }}
                    />
                  </div>
                  <span className="flex-1 text-sm">{a.label}</span>
                  <Check size={16} className="text-emerald-400" />
                </div>
              ))}
            </div>
            <Button className="mt-5 w-full">
              <Download size={16} /> Export all 4 aspects
            </Button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

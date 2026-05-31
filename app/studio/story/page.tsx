"use client";

import * as React from "react";
import { Wand2, Film, Download, RotateCcw, Music, Mic, Globe } from "lucide-react";
import { AppShell } from "@/components/app/app-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { Stepper } from "@/components/app/stepper";
import { ShotCard } from "@/components/app/shot-card";
import { Timeline } from "@/components/app/timeline";
import { CreditBadge } from "@/components/app/credit-badge";
import {
  PIPELINE_STAGES, STORY_TEMPLATES, SAMPLE_SHOTS, LANGUAGES,
} from "@/lib/sample-data";
import { CREDIT_COSTS } from "@/lib/plans";

const STAGE_TABS = PIPELINE_STAGES.map((s) => ({ id: s.id, label: s.label }));

export default function StoryStudioPage() {
  const [stage, setStage] = React.useState("storyboard");
  const [template, setTemplate] = React.useState("pitch");
  const stageIdx = PIPELINE_STAGES.findIndex((s) => s.id === stage);
  const credits = 962;

  return (
    <AppShell title="Story Studio" credits={credits}>
      <div className="grid gap-6 xl:grid-cols-[340px_1fr]">
        {/* ---- Input panel ---- */}
        <aside className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <label className="mb-2 block text-sm text-muted">Your idea or script</label>
            <textarea
              defaultValue="A 90-second pitch for a tool that turns decks into narrated films. Hook in the first 2 seconds, end on a clear CTA."
              rows={5}
              className="w-full resize-none rounded-xl border border-white/10 bg-bg/50 p-3 text-sm outline-none focus:border-accent/50"
            />

            <label className="mb-2 mt-4 block text-sm text-muted">Template</label>
            <div className="grid grid-cols-2 gap-2">
              {STORY_TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTemplate(t.id)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                    template === t.id
                      ? "border-accent/50 bg-accent/10 text-accent"
                      : "border-white/10 text-muted hover:border-white/25"
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <p className="mt-2 font-mono text-[0.65rem] text-faint">
              {STORY_TEMPLATES.find((t) => t.id === template)?.arc}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-sm text-muted">Aspect</label>
                <select className="w-full rounded-lg border border-white/10 bg-bg/50 px-3 py-2 text-sm outline-none">
                  <option>16:9</option>
                  <option>9:16</option>
                  <option>1:1</option>
                  <option>4:5</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-muted">
                  <Globe size={12} className="mr-1 inline" />
                  Language
                </label>
                <select className="w-full rounded-lg border border-white/10 bg-bg/50 px-3 py-2 text-sm outline-none">
                  {LANGUAGES.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            <Button className="mt-5 w-full">
              <Wand2 size={16} /> Generate storyboard
            </Button>
            <div className="mt-3 flex items-center justify-between text-xs text-faint">
              <span>Cost to generate</span>
              <CreditBadge balance={credits} cost={CREDIT_COSTS.storyboard} />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface/50 p-5">
            <h3 className="font-display text-base">Style lock</h3>
            <p className="mt-1 text-xs text-muted">
              One look across the whole film — no mid-film drift.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Editorial", "Warm", "Cinematic", "Hand-drawn", "3D toon"].map(
                (s, i) => (
                  <span
                    key={s}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      i === 2
                        ? "border-accent/50 bg-accent/10 text-accent"
                        : "border-white/10 text-muted"
                    }`}
                  >
                    {s}
                  </span>
                ),
              )}
            </div>
          </div>
        </aside>

        {/* ---- Pipeline canvas ---- */}
        <section className="min-w-0 space-y-5">
          <div className="rounded-2xl border border-white/10 bg-surface/40 p-4">
            <Stepper steps={PIPELINE_STAGES} current={stageIdx} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tabs tabs={STAGE_TABS} value={stage} onValueChange={setStage} />
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <RotateCcw size={14} /> Re-run stage
              </Button>
              <Button variant="secondary" size="sm">
                <Mic size={14} /> Voice
              </Button>
              <Button variant="secondary" size="sm">
                <Music size={14} /> Music
              </Button>
            </div>
          </div>

          {/* Storyboard grid */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg">
                Storyboard · {SAMPLE_SHOTS.length} shots
              </h2>
              <Badge tone="outline">Max 8s / shot</Badge>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
              {SAMPLE_SHOTS.map((shot) => (
                <ShotCard key={shot.id} shot={shot} />
              ))}
            </div>
          </div>

          {/* Timeline */}
          <Timeline shots={SAMPLE_SHOTS} />

          {/* Export bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-accent/20 bg-accent/5 p-5">
            <div className="flex items-center gap-3">
              <Film className="text-accent" />
              <div>
                <p className="font-display text-lg">Export your story</p>
                <p className="text-sm text-muted">
                  16:9 · 1080p · captions on · no watermark
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CreditBadge balance={credits} cost={CREDIT_COSTS.finalRender1080} />
              <Button>
                <Download size={16} /> Render &amp; export
              </Button>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

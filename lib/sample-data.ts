/**
 * Sample content that powers the Phase 1 front-end prototype. In production this
 * is replaced by data from the AI pipeline (lib/ai/pipeline.ts) + DB.
 */

export type ShotStatus = "ready" | "rendering" | "queued" | "draft";

export interface Shot {
  id: string;
  scene: number;
  shot: number;
  title: string;
  vo: string;
  camera: string;
  durationSec: number;
  status: ShotStatus;
}

export interface SampleProject {
  id: string;
  title: string;
  studio: "story" | "presenter" | "brand";
  template: string;
  language: string;
  aspect: string;
  status: string;
  updated: string;
  credits: number;
}

export const PIPELINE_STAGES = [
  { id: "script", label: "Script + Beat Sheet", code: "C1" },
  { id: "storyboard", label: "Storyboard", code: "C2" },
  { id: "character", label: "Character Sheets", code: "C3" },
  { id: "keyframes", label: "Keyframes", code: "C4" },
  { id: "motion", label: "Animate", code: "C5" },
  { id: "audio", label: "Voice + Music", code: "C6" },
  { id: "assembly", label: "Assemble", code: "C7" },
  { id: "export", label: "Export + Share", code: "C8" },
];

export const STORY_TEMPLATES = [
  { id: "pitch", name: "Pitch", arc: "Problem → Solution → Proof → CTA" },
  { id: "walkthrough", name: "Solution Walkthrough", arc: "Context → Steps → Outcome" },
  { id: "demo", name: "Product Demo", arc: "Hook → Features → Wow → CTA" },
  { id: "case", name: "Customer Story", arc: "Before → Change → After" },
  { id: "founder", name: "Founder Story", arc: "Origin → Mission → Vision" },
  { id: "explainer", name: "Explainer", arc: "Question → Insight → Takeaway" },
];

export const SAMPLE_SHOTS: Shot[] = [
  {
    id: "s1",
    scene: 1,
    shot: 1,
    title: "Cold open — the problem",
    vo: "Every founder has ninety seconds to make an investor care.",
    camera: "Slow push-in, medium close-up",
    durationSec: 6,
    status: "ready",
  },
  {
    id: "s2",
    scene: 1,
    shot: 2,
    title: "The stakes",
    vo: "Most decks die in the first slide. Yours won't.",
    camera: "Static wide, low angle",
    durationSec: 5,
    status: "ready",
  },
  {
    id: "s3",
    scene: 2,
    shot: 1,
    title: "Meet the solution",
    vo: "Paste your idea. Watch it become a film.",
    camera: "Orbit left, hero framing",
    durationSec: 7,
    status: "rendering",
  },
  {
    id: "s4",
    scene: 2,
    shot: 2,
    title: "Consistent cast",
    vo: "Your character stays the same in every shot.",
    camera: "Match cut, eye-level",
    durationSec: 6,
    status: "queued",
  },
  {
    id: "s5",
    scene: 3,
    shot: 1,
    title: "The payoff",
    vo: "One idea in. One cinematic story out.",
    camera: "Crane up, reveal",
    durationSec: 8,
    status: "draft",
  },
];

export const SAMPLE_PROJECTS: SampleProject[] = [
  {
    id: "p1",
    title: "Seed round — 90-second pitch",
    studio: "story",
    template: "Pitch",
    language: "English",
    aspect: "16:9",
    status: "Ready to export",
    updated: "2h ago",
    credits: 38,
  },
  {
    id: "p2",
    title: "Q2 platform deck → explainer",
    studio: "presenter",
    template: "Solution Walkthrough",
    language: "Spanish",
    aspect: "16:9",
    status: "Rendering 3 shots",
    updated: "Yesterday",
    credits: 64,
  },
  {
    id: "p3",
    title: "Acme customer story",
    studio: "brand",
    template: "Customer Story",
    language: "German",
    aspect: "9:16",
    status: "Draft",
    updated: "3 days ago",
    credits: 0,
  },
];

export const SAMPLE_CHARACTERS = [
  {
    id: "c1",
    name: "Maya — Founder",
    source: "photo",
    descriptor: "early-30s, warm, charcoal blazer, short curls, confident",
    shots: 14,
    consent: true,
  },
  {
    id: "c2",
    name: "The Analyst",
    source: "text",
    descriptor: "androgynous, minimalist, slate turtleneck, calm authority",
    shots: 9,
    consent: false,
  },
  {
    id: "c3",
    name: "Spokes-mascot 'Bolt'",
    source: "text",
    descriptor: "friendly amber robot, rounded forms, single expressive eye",
    shots: 22,
    consent: false,
  },
];

export const LANGUAGES = [
  "English", "Spanish", "Mandarin", "Hindi", "Arabic", "Portuguese",
  "French", "German", "Japanese", "Korean", "Italian", "Dutch",
  "Polish", "Turkish", "Vietnamese", "Indonesian", "Thai", "Swedish",
  "Hebrew", "Greek",
];

export const GALLERY = [
  { id: "g1", title: "Fintech seed pitch", template: "Pitch", aspect: "16:9", hue: 18 },
  { id: "g2", title: "DevTool product demo", template: "Product Demo", aspect: "16:9", hue: 14 },
  { id: "g3", title: "Healthcare explainer", template: "Explainer", aspect: "9:16", hue: 28 },
  { id: "g4", title: "SaaS customer story", template: "Customer Story", aspect: "1:1", hue: 22 },
  { id: "g5", title: "Founder origin film", template: "Founder Story", aspect: "16:9", hue: 12 },
  { id: "g6", title: "Solution walkthrough", template: "Solution Walkthrough", aspect: "16:9", hue: 32 },
];

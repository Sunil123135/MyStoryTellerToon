/**
 * Runtime AI orchestration — the eight server-side stages (spec section 6).
 * Each stage calls the LLM/media adapters and emits strict JSON consumed by the
 * next stage. The prompts below are the authoritative stage briefs; the LLM
 * adapter (Claude) fills them and validates output against the zod schemas.
 */
import { z } from "zod";

export const MAX_SHOT_SECONDS = Number(
  process.env.NEXT_PUBLIC_MAX_SHOT_SECONDS ?? 8,
);

export type StageCode =
  | "C1" | "C2" | "C3" | "C4" | "C5" | "C6" | "C7" | "C8";

export interface StageBrief {
  code: StageCode;
  name: string;
  /** Words ≈ duration × 2.3 for VO pacing (C1). */
  system: string;
}

export const STAGES: Record<StageCode, StageBrief> = {
  C1: {
    code: "C1",
    name: "Script + Beat Sheet",
    system:
      "You are a story director. Write a logline and a beat sheet with a hook in the first 2 seconds, escalation, and a payoff. Business templates lead with the buyer's problem and end on a CTA. Target voiceover words ≈ duration × 2.3.",
  },
  C2: {
    code: "C2",
    name: "Storyboard Director",
    system: `Split the script into scenes, then shots no longer than ${MAX_SHOT_SECONDS}s. Per shot define setting, characters, camera (size/angle/move), action, lighting, the VO line, and duration. Enforce spatial and style continuity across shots.`,
  },
  C3: {
    code: "C3",
    name: "Character Designer",
    system:
      "From a photo (with consent flag) or text, produce a canonical identity_descriptor and a reference handle for IP-Adapter / character-ID. This descriptor is injected verbatim into every shot featuring the character.",
  },
  C4: {
    code: "C4",
    name: "Keyframe Prompt Builder",
    system:
      "Compose positive and negative image prompts with locked identity, style, camera, aspect, and brand palette. Identity descriptor must appear verbatim.",
  },
  C5: {
    code: "C5",
    name: "Motion Prompt Builder",
    system:
      "Describe camera and subject motion that animates the still within the shot duration without breaking identity or style.",
  },
  C6: {
    code: "C6",
    name: "Voice + Music Director",
    system:
      "Choose a voice persona and per-line SSML/pacing; flag lip-sync lines. Define a music mood arc (intro → build → resolve).",
  },
  C7: {
    code: "C7",
    name: "Assembly Planner",
    system:
      "Produce an edit decision list (cut order, transitions, timing aligned to VO), caption styling, and a CTA end-card.",
  },
  C8: {
    code: "C8",
    name: "Safety + Likeness Gate",
    system:
      "Run on every user and generated prompt. Real-person likeness requires a stored consent record. Block disallowed content, deceptive claims, and IP misuse. Attach provenance/watermark metadata to exports.",
  },
};

/* ---- Output schemas (validated after each LLM call) ---- */

export const beatSheetSchema = z.object({
  logline: z.string(),
  beats: z.array(
    z.object({
      beat: z.string(),
      on_screen: z.string(),
      voiceover: z.string(),
    }),
  ),
  est_duration_sec: z.number(),
});

export const storyboardSchema = z.object({
  scenes: z.array(
    z.object({
      scene_idx: z.number(),
      shots: z.array(
        z.object({
          shot_idx: z.number(),
          setting: z.string(),
          characters: z.array(z.string()),
          camera: z.object({
            size: z.string(),
            angle: z.string(),
            move: z.string(),
          }),
          action: z.string(),
          lighting: z.string(),
          voiceover: z.string(),
          duration_sec: z.number().max(MAX_SHOT_SECONDS),
        }),
      ),
    }),
  ),
});

export const characterSchema = z.object({
  identity_descriptor: z.string(),
  reference_handle: z.string(),
  style_tags: z.array(z.string()),
});

export type BeatSheet = z.infer<typeof beatSheetSchema>;
export type Storyboard = z.infer<typeof storyboardSchema>;

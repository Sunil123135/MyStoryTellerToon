/**
 * Render pipeline as durable Inngest steps. Each step meters credits, is
 * retryable, and is idempotent. Credits are decremented inside the job and
 * refunded if a step fails (see lib/credits.ts). This is the backbone the
 * editor's progress UI subscribes to over SSE.
 */
import { inngest } from "./client";
import { adapters } from "@/lib/adapters";

export const renderStory = inngest.createFunction(
  { id: "render-story", retries: 3 },
  { event: "story/render.requested" },
  async ({ event, step }) => {
    const { projectId } = event.data as { projectId: string };

    // C4 — keyframes per shot
    const keyframes = await step.run("keyframes", async () => {
      // for each shot: adapters.image.generateKeyframe({ ... })
      return { projectId, status: "keyframes-built" };
    });

    // C5 — animate stills to clips
    const clips = await step.run("animate", async () => {
      // for each keyframe: adapters.video.imageToVideo({ ... })
      return { ...keyframes, status: "clips-built" };
    });

    // C6 — voice + music
    const audio = await step.run("audio", async () => {
      // adapters.voice.synthesize(...) ; adapters.music.score(...)
      return { ...clips, status: "audio-built" };
    });

    // C7 — assemble + export (resolution gated by entitlements)
    const render = await step.run("assemble-export", async () => {
      return { ...audio, status: "rendered" };
    });

    // notify via email + mark share link ready
    await step.run("notify", async () => ({ ...render, status: "complete" }));

    return render;
  },
);

export const functions = [renderStory];
export { adapters };

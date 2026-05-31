/**
 * Model-agnostic provider adapter interfaces (spec section 7).
 * Every concrete model is chosen via env and called through the job queue with
 * credit metering, retries, and idempotency keys. Swapping a model = swapping
 * an implementation behind one of these interfaces — no caller changes.
 */

export interface GenResult<T> {
  ok: boolean;
  data?: T;
  costCredits: number;
  provider: string;
  error?: string;
}

export interface ImageProvider {
  name: string;
  /** Build a keyframe still with locked identity + style + brand + aspect. */
  generateKeyframe(input: {
    positivePrompt: string;
    negativePrompt: string;
    referenceImageUrls?: string[];
    aspect: string;
    seed?: number;
  }): Promise<GenResult<{ imageUrl: string }>>;
}

export interface CharacterEngine {
  name: string;
  /** Derive a reusable identity handle (IP-Adapter / single-ref LoRA / char-ID). */
  lockIdentity(input: {
    sourceType: "photo" | "text";
    refImageUrls?: string[];
    descriptor: string;
    consentRecordId?: string;
  }): Promise<GenResult<{ identityHandle: string; identityDescriptor: string }>>;
}

export interface VideoProvider {
  name: string;
  /** Animate a still into a clip within `durationSec` (<= MAX_SHOT_SECONDS). */
  imageToVideo(input: {
    imageUrl: string;
    motionPrompt: string;
    durationSec: number;
  }): Promise<GenResult<{ videoUrl: string }>>;
}

export interface VoiceProvider {
  name: string;
  synthesize(input: {
    text: string;
    language: string;
    voiceId?: string;
    ssml?: string;
  }): Promise<GenResult<{ audioUrl: string; durationSec: number }>>;
}

export interface MusicProvider {
  name: string;
  score(input: {
    moodArc: string;
    durationSec: number;
  }): Promise<GenResult<{ audioUrl: string }>>;
}

export interface LipSyncProvider {
  name: string;
  sync(input: {
    presenterImageUrl: string;
    audioUrl: string;
  }): Promise<GenResult<{ videoUrl: string }>>;
}

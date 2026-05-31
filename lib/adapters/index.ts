/**
 * Env-selected adapter registry. Concrete implementations live in sibling files
 * (e.g. ./image/fal.ts, ./video/kling.ts) and are wired here based on env. The
 * stubs below keep the contract typed during Phase 1; replace `notImplemented`
 * with real provider calls as each integration is connected.
 */
import type {
  ImageProvider, VideoProvider, VoiceProvider, MusicProvider,
  CharacterEngine, LipSyncProvider, GenResult,
} from "./types";

function notImplemented(provider: string): GenResult<never> {
  return {
    ok: false,
    costCredits: 0,
    provider,
    error: `Adapter "${provider}" not implemented yet — connect its API key (see .env.example).`,
  };
}

const env = (k: string, fallback: string) => process.env[k] ?? fallback;

export const imageProvider: ImageProvider = {
  name: env("IMAGE_PROVIDER", "fal"),
  async generateKeyframe() {
    return notImplemented(env("IMAGE_PROVIDER", "fal"));
  },
};

export const characterEngine: CharacterEngine = {
  name: "ip-adapter",
  async lockIdentity() {
    return notImplemented("ip-adapter");
  },
};

export const videoProvider: VideoProvider = {
  name: env("VIDEO_PROVIDER", "kling"),
  async imageToVideo() {
    return notImplemented(env("VIDEO_PROVIDER", "kling"));
  },
};

export const voiceProvider: VoiceProvider = {
  name: env("TTS_PROVIDER", "elevenlabs"),
  async synthesize() {
    return notImplemented(env("TTS_PROVIDER", "elevenlabs"));
  },
};

export const musicProvider: MusicProvider = {
  name: env("MUSIC_PROVIDER", "library"),
  async score() {
    return notImplemented(env("MUSIC_PROVIDER", "library"));
  },
};

export const lipSyncProvider: LipSyncProvider = {
  name: env("LIPSYNC_PROVIDER", "sync"),
  async sync() {
    return notImplemented(env("LIPSYNC_PROVIDER", "sync"));
  },
};

export const adapters = {
  image: imageProvider,
  character: characterEngine,
  video: videoProvider,
  voice: voiceProvider,
  music: musicProvider,
  lipSync: lipSyncProvider,
};

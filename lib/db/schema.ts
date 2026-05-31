/**
 * Drizzle schema — the full data model from the build spec (section 8).
 * Run `npm run db:generate && npm run db:migrate` against your Neon database.
 * Phase 1 (static front-end) does not touch the DB; this is the contract the
 * backend phases build against.
 */
import {
  pgTable, text, timestamp, integer, boolean, jsonb, uuid, pgEnum,
} from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["owner", "admin", "editor", "viewer"]);
export const studioEnum = pgEnum("studio", ["story", "presenter", "brand"]);
export const planEnum = pgEnum("plan", [
  "free", "creator", "pro", "team", "enterprise",
]);
export const jobStatusEnum = pgEnum("job_status", [
  "queued", "running", "succeeded", "failed", "refunded",
]);
export const shotStatusEnum = pgEnum("shot_status", [
  "draft", "queued", "rendering", "ready", "failed",
]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  image: text("image"),
  defaultOrgId: uuid("default_org_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orgs = pgTable("orgs", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  plan: planEnum("plan").default("free").notNull(),
  ssoConnectionId: text("sso_connection_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const memberships = pgTable("memberships", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  orgId: uuid("org_id").notNull().references(() => orgs.id, { onDelete: "cascade" }),
  role: roleEnum("role").default("editor").notNull(),
});

export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id").notNull().references(() => orgs.id, { onDelete: "cascade" }),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubId: text("stripe_sub_id"),
  plan: planEnum("plan").default("free").notNull(),
  status: text("status").default("active").notNull(),
  currentPeriodEnd: timestamp("current_period_end"),
  seats: integer("seats").default(1).notNull(),
});

export const entitlements = pgTable("entitlements", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id").notNull().references(() => orgs.id, { onDelete: "cascade" }),
  maxResolution: text("max_resolution").default("720p").notNull(),
  watermark: boolean("watermark").default(true).notNull(),
  priorityQueue: boolean("priority_queue").default(false).notNull(),
  sso: boolean("sso").default(false).notNull(),
  voiceCloning: boolean("voice_cloning").default(false).notNull(),
  seats: integer("seats").default(1).notNull(),
});

export const creditWallet = pgTable("credit_wallet", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id").notNull().references(() => orgs.id, { onDelete: "cascade" }),
  balance: integer("balance").default(40).notNull(),
});

export const creditLedger = pgTable("credit_ledger", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id").notNull().references(() => orgs.id, { onDelete: "cascade" }),
  delta: integer("delta").notNull(),
  reason: text("reason").notNull(),
  jobId: uuid("job_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const brandKits = pgTable("brand_kits", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id").notNull().references(() => orgs.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  logoUrl: text("logo_url"),
  paletteJson: jsonb("palette_json"),
  fontsJson: jsonb("fonts_json"),
  tone: text("tone"),
  mascotCharacterId: uuid("mascot_character_id"),
});

export const consentRecords = pgTable("consent_records", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id),
  subject: text("subject").notNull(),
  evidenceUrl: text("evidence_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const characters = pgTable("characters", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id").notNull().references(() => orgs.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  sourceType: text("source_type").notNull(), // photo | text
  refImageUrlsJson: jsonb("ref_image_urls_json"),
  identityDescriptor: text("identity_descriptor"),
  consentRecordId: uuid("consent_record_id").references(() => consentRecords.id),
  styleTagsJson: jsonb("style_tags_json"),
});

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id").notNull().references(() => orgs.id, { onDelete: "cascade" }),
  studio: studioEnum("studio").notNull(),
  title: text("title").notNull(),
  template: text("template"),
  style: text("style"),
  aspect: text("aspect").default("16:9"),
  language: text("language").default("English"),
  brandKitId: uuid("brand_kit_id").references(() => brandKits.id),
  status: text("status").default("draft").notNull(),
  shareToken: text("share_token"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const imports = pgTable("imports", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(), // deck_pptx | deck_pdf | outline
  fileUrl: text("file_url"),
  parsedJson: jsonb("parsed_json"),
});

export const scripts = pgTable("scripts", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  ideaText: text("idea_text"),
  scriptJson: jsonb("script_json"),
  beatSheetJson: jsonb("beat_sheet_json"),
  version: integer("version").default(1).notNull(),
});

export const storyboards = pgTable("storyboards", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  scenesJson: jsonb("scenes_json"),
});

export const shots = pgTable("shots", {
  id: uuid("id").primaryKey().defaultRandom(),
  storyboardId: uuid("storyboard_id").notNull().references(() => storyboards.id, { onDelete: "cascade" }),
  sceneIdx: integer("scene_idx").notNull(),
  shotIdx: integer("shot_idx").notNull(),
  promptJson: jsonb("prompt_json"),
  characterIdsJson: jsonb("character_ids_json"),
  keyframeUrl: text("keyframe_url"),
  videoClipUrl: text("video_clip_url"),
  durationSec: integer("duration_sec"),
  status: shotStatusEnum("status").default("draft").notNull(),
});

export const voiceovers = pgTable("voiceovers", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  language: text("language").notNull(),
  voiceId: text("voice_id"),
  linesJson: jsonb("lines_json"),
  audioUrl: text("audio_url"),
});

export const assets = pgTable("assets", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(), // image | video | audio | music | caption
  url: text("url").notNull(),
  metaJson: jsonb("meta_json"),
});

export const renders = pgTable("renders", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  aspect: text("aspect").notNull(),
  resolution: text("resolution").notNull(),
  url: text("url"),
  durationSec: integer("duration_sec"),
  costCredits: integer("cost_credits").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const jobs = pgTable("jobs", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }),
  stage: text("stage").notNull(), // C1..C8
  provider: text("provider"),
  status: jobStatusEnum("status").default("queued").notNull(),
  costCredits: integer("cost_credits").default(0).notNull(),
  payloadJson: jsonb("payload_json"),
  resultJson: jsonb("result_json"),
  error: text("error"),
});

export const shareViews = pgTable("share_views", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id").notNull().references(() => projects.id, { onDelete: "cascade" }),
  viewedAt: timestamp("viewed_at").defaultNow().notNull(),
  referrer: text("referrer"),
});

export const auditLog = pgTable("audit_log", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id").references(() => orgs.id, { onDelete: "cascade" }),
  actorId: uuid("actor_id").references(() => users.id),
  action: text("action").notNull(),
  metaJson: jsonb("meta_json"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

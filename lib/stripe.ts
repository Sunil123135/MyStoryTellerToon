/**
 * Stripe client + plan↔price mapping (spec section 4).
 * Webhooks (signed + idempotent) live in app/api/stripe/webhook/route.ts in the
 * backend phase and reconcile to subscriptions, entitlements, and credit_ledger.
 */
import Stripe from "stripe";
import type { PlanId } from "@/lib/plans";

const key = process.env.STRIPE_SECRET_KEY;

// Guard so importing this module never throws during the static build.
export const stripe = key
  ? new Stripe(key, { apiVersion: "2024-06-20" })
  : (null as unknown as Stripe);

/** Map plans → Stripe Price IDs (set these in env once products exist). */
export const PRICE_IDS: Record<Exclude<PlanId, "free" | "enterprise">, string> = {
  creator: process.env.STRIPE_PRICE_CREATOR ?? "",
  pro: process.env.STRIPE_PRICE_PRO ?? "",
  team: process.env.STRIPE_PRICE_TEAM ?? "",
};

/** Entitlements granted per plan — gate every premium feature server-side. */
export const PLAN_ENTITLEMENTS: Record<
  PlanId,
  {
    maxResolution: "720p" | "1080p" | "4k";
    watermark: boolean;
    priorityQueue: boolean;
    sso: boolean;
    voiceCloning: boolean;
    seats: number;
    monthlyCredits: number;
  }
> = {
  free: { maxResolution: "720p", watermark: true, priorityQueue: false, sso: false, voiceCloning: false, seats: 1, monthlyCredits: 40 },
  creator: { maxResolution: "1080p", watermark: false, priorityQueue: false, sso: false, voiceCloning: false, seats: 1, monthlyCredits: 1000 },
  pro: { maxResolution: "4k", watermark: false, priorityQueue: true, sso: false, voiceCloning: true, seats: 3, monthlyCredits: 3000 },
  team: { maxResolution: "4k", watermark: false, priorityQueue: true, sso: true, voiceCloning: true, seats: 10, monthlyCredits: 10000 },
  enterprise: { maxResolution: "4k", watermark: false, priorityQueue: true, sso: true, voiceCloning: true, seats: 50, monthlyCredits: 100000 },
};

/** Stripe webhook events to handle (signed + idempotent). */
export const HANDLED_EVENTS = [
  "checkout.session.completed",
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
  "invoice.paid",
  "invoice.payment_failed",
] as const;

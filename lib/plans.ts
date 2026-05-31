/**
 * Plans, entitlements, and credit costs.
 * In production these are seeded into the DB (see lib/db/schema.ts) and read at
 * runtime; this file is the single source of truth used by the marketing +
 * billing UI and by the seed script. 1 credit = 1 render unit.
 */

export type PlanId = "free" | "creator" | "pro" | "team" | "enterprise";

export interface Plan {
  id: PlanId;
  name: string;
  price: string;
  cadence: string;
  monthlyCredits: number | "custom";
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    cadence: "forever",
    monthlyCredits: 40,
    blurb: "Make your first shareable story in the free trial.",
    features: [
      "40 trial credits",
      "720p export",
      "1 brand kit",
      "Watermarked exports",
      "Story & Presenter studios",
    ],
    cta: "Start free",
  },
  {
    id: "creator",
    name: "Creator",
    price: "$19",
    cadence: "per month",
    monthlyCredits: 1000,
    blurb: "For solo founders and creators shipping regularly.",
    features: [
      "1,000 credits / mo",
      "1080p export",
      "No watermark",
      "All styles & templates",
      "Multilingual voiceover (40 languages)",
    ],
    cta: "Choose Creator",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$49",
    cadence: "per month",
    monthlyCredits: 3000,
    blurb: "For pre-sales engineers and product marketers.",
    features: [
      "3,000 credits / mo",
      "4K export",
      "Priority render queue",
      "Voice cloning",
      "3 seats",
    ],
    cta: "Choose Pro",
    featured: true,
  },
  {
    id: "team",
    name: "Team / Business",
    price: "$149",
    cadence: "per month",
    monthlyCredits: 10000,
    blurb: "For teams standardizing on-brand storytelling.",
    features: [
      "10,000 credits / mo",
      "SSO (SAML/OIDC)",
      "10 seats",
      "Shared brand kits",
      "Usage analytics",
    ],
    cta: "Choose Team",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    cadence: "annual",
    monthlyCredits: "custom",
    blurb: "Security, scale, and white-glove onboarding.",
    features: [
      "Custom credits",
      "SAML + SCIM",
      "SLA & dedicated support",
      "Invoicing / PO",
      "Audit log & DPA",
    ],
    cta: "Talk to sales",
  },
];

/** Credit cost shown to the user BEFORE any paid action (build trust). */
export const CREDIT_COSTS = {
  script: 1,
  storyboard: 2,
  characterSheet: 3,
  keyframe: 2,
  videoClip: 6,
  voiceoverLine: 1,
  lipSyncLine: 2,
  finalRender720: 4,
  finalRender1080: 8,
  finalRender4k: 20,
} as const;

export type CreditAction = keyof typeof CREDIT_COSTS;

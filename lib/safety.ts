/**
 * C8 — Safety + Likeness gate (spec section 6 + 11).
 * Runs on every user-supplied and generated prompt before any media call.
 */

export interface SafetyVerdict {
  allowed: boolean;
  reasons: string[];
  requiresConsent: boolean;
}

const DECEPTIVE_CLAIMS = [
  /\bguaranteed returns?\b/i,
  /\bcure[sd]?\b/i,
  /\b100% (?:safe|risk[- ]free)\b/i,
];

/**
 * Lightweight pre-check. In production this is paired with the Claude safety
 * adapter for nuanced classification; both must pass.
 */
export function screenPrompt(input: {
  prompt: string;
  depictsRealPerson: boolean;
  hasConsentRecord: boolean;
}): SafetyVerdict {
  const reasons: string[] = [];

  for (const re of DECEPTIVE_CLAIMS) {
    if (re.test(input.prompt)) reasons.push("Potentially deceptive claim.");
  }

  const requiresConsent = input.depictsRealPerson;
  if (requiresConsent && !input.hasConsentRecord) {
    reasons.push("Real-person likeness requires a stored consent record.");
  }

  return {
    allowed: reasons.length === 0,
    reasons,
    requiresConsent,
  };
}

/** Provenance metadata attached to every export. */
export function provenance(meta: { projectId: string; orgId: string }) {
  return {
    generator: "My Story Teller Toon",
    ai_generated: true,
    project_id: meta.projectId,
    org_id: meta.orgId,
    created_at: new Date().toISOString(),
  };
}

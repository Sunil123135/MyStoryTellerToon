/**
 * Credit metering (spec section 4 + 11).
 * - Cost is shown BEFORE any paid action (the UI uses quoteCost()).
 * - Decrement is atomic and happens inside the job transaction.
 * - Failed renders auto-refund.
 * - Hard-stop + upsell when balance would go negative.
 */
import { CREDIT_COSTS, type CreditAction } from "@/lib/plans";

export function quoteCost(action: CreditAction): number {
  return CREDIT_COSTS[action];
}

export class InsufficientCreditsError extends Error {
  constructor(
    public needed: number,
    public available: number,
  ) {
    super(`Need ${needed} credits, only ${available} available.`);
    this.name = "InsufficientCreditsError";
  }
}

/* ----------------------------------------------------------------------
 * Backend implementation sketch (Drizzle + Neon). Atomic via a single
 * UPDATE ... WHERE balance >= cost RETURNING, then a ledger row.
 *
 * import { db, schema } from "@/lib/db";
 * import { and, eq, sql } from "drizzle-orm";
 *
 * export async function debitCredits(orgId: string, action: CreditAction, jobId: string) {
 *   const cost = quoteCost(action);
 *   const [row] = await db.update(schema.creditWallet)
 *     .set({ balance: sql`${schema.creditWallet.balance} - ${cost}` })
 *     .where(and(eq(schema.creditWallet.orgId, orgId),
 *                sql`${schema.creditWallet.balance} >= ${cost}`))
 *     .returning({ balance: schema.creditWallet.balance });
 *   if (!row) throw new InsufficientCreditsError(cost, 0);
 *   await db.insert(schema.creditLedger).values({ orgId, delta: -cost, reason: action, jobId });
 *   return row.balance;
 * }
 *
 * export async function refundCredits(orgId: string, action: CreditAction, jobId: string) {
 *   const cost = quoteCost(action);
 *   await db.update(schema.creditWallet)
 *     .set({ balance: sql`${schema.creditWallet.balance} + ${cost}` })
 *     .where(eq(schema.creditWallet.orgId, orgId));
 *   await db.insert(schema.creditLedger).values({ orgId, delta: cost, reason: `refund:${action}`, jobId });
 * }
 * -------------------------------------------------------------------- */

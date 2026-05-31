/**
 * Auth.js (NextAuth v5) configuration contract + RBAC helpers.
 *
 * Activation (backend phase):
 *   npm i next-auth@beta @auth/drizzle-adapter
 * then uncomment the NextAuth wiring below. Kept as data here so the static
 * front-end builds without the dependency. SSO accounts are managed by the
 * user's IdP — we never store SSO passwords.
 */

export type Role = "owner" | "admin" | "editor" | "viewer";

/** Consumer + enterprise providers (spec section 3). */
export const AUTH_PROVIDERS = [
  "google",
  "microsoft-entra-id",
  "github",
  "apple",
  "email", // passwordless magic link
  "saml", // enterprise SSO via WorkOS / BoxyHQ
  "oidc",
] as const;

/** Server-side RBAC — enforced on every mutation and billing action. */
const RANK: Record<Role, number> = { viewer: 0, editor: 1, admin: 2, owner: 3 };

export function can(role: Role, minimum: Role): boolean {
  return RANK[role] >= RANK[minimum];
}

export const PERMISSIONS = {
  createProject: "editor",
  renderExport: "editor",
  manageBilling: "admin",
  manageMembers: "admin",
  configureSso: "owner",
  deleteOrg: "owner",
} satisfies Record<string, Role>;

/* ----------------------------------------------------------------------
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import MicrosoftEntraId from "next-auth/providers/microsoft-entra-id";
import GitHub from "next-auth/providers/github";
import Apple from "next-auth/providers/apple";
import Resend from "next-auth/providers/resend";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { db } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db),
  session: { strategy: "jwt" },
  providers: [Google, MicrosoftEntraId, GitHub, Apple, Resend({ from: process.env.EMAIL_FROM })],
});
---------------------------------------------------------------------- */

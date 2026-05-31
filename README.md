# My Story Teller Toon

**The storytelling studio for presenters & solution creators.**
Turn an idea, a deck, or a script into a cinematic narrated story — for pitches, demos, and explainers.

> **Status — Phase 1 of 8: deployable front-end + architecture scaffolding.**
> This repo currently ships the complete *Editorial Cinematic* product experience as a
> static, host-anywhere front-end, plus the full data model, provider-adapter
> interfaces, and AI-pipeline definitions the backend phases build against. The live
> backend (Auth.js, Stripe, the AI render pipeline) activates as you connect each
> service — see **Going live** below. Nothing here needs a secret to deploy.

---

## What's in the box (Phase 1)

| Surface | Route | Notes |
|---|---|---|
| Landing | `/` | Cinematic hero, three studios, 8-stage pipeline, gallery, pricing CTA |
| Pricing | `/pricing` | Transparent table, per-action credit costs, FAQ |
| Sign in | `/login` | Google / Microsoft / GitHub / Apple / magic-link / SSO (UI) |
| Dashboard | `/dashboard` | Projects, stats, character library |
| Story Studio | `/studio/story` | Full pipeline: input → storyboard grid → timeline → export |
| Presenter Studio | `/studio/presenter` | Deck import, slide→story, presenter avatar + consent, share analytics |
| Brand Studio | `/studio/brand` | Brand kit, CTA end-card, batch social export |
| Share page | `/s/demo` | Public, fast, chapters + captions + soft CTA |

**Design system** — `app/globals.css` (tokens) + `tailwind.config.ts` (theme) + a component
kit in `components/` (Button, Card, Badge, Tabs, Timeline, ShotCard, CreditBadge, PricingTable,
Stepper). Dark "warm near-black" + paper-warm light theme, molten-amber accent, film-grain
overlay, scroll-reveal motion, WCAG-AA focus states, and `prefers-reduced-motion` support.

**Architecture scaffolding** (typed, ready to implement):
- `lib/db/schema.ts` — full Drizzle schema (every table from the spec)
- `lib/adapters/` — model-agnostic provider interfaces + env-selected registry
- `lib/ai/pipeline.ts` — the eight stages C1–C8 with prompt briefs + zod output schemas
- `lib/inngest/` — durable render-job pipeline
- `lib/auth.ts` · `lib/stripe.ts` · `lib/credits.ts` · `lib/safety.ts`

---

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind · Drizzle ORM + Neon Postgres ·
Auth.js v5 · Stripe · Inngest (jobs) · Cloudflare R2 / S3 · Resend · Sentry ·
model-agnostic AI adapters (Claude · fal.ai/Replicate · ElevenLabs · Kling/Veo · lip-sync).

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

## Deploy to Netlify (connect this repo)

1. Push to GitHub (already wired to `Sunil123135/MyStoryTellerToon`).
2. In Netlify: **Add new site → Import an existing project → GitHub → MyStoryTellerToon**.
3. Netlify reads `netlify.toml` automatically: build `npm run build`, publish `out`.
4. Click **Deploy**. Every push to `main` redeploys.

Phase 1 needs **no environment variables**. The backend phases add them under
**Site settings → Environment variables** (see `.env.example`).

---

## Going live (backend phases)

1. In `next.config.mjs`, remove `output: "export"` and the two `ignore*` flags.
2. In `netlify.toml`, enable the `@netlify/plugin-nextjs` block and drop `publish = "out"`.
3. Provision: Neon (`DATABASE_URL`), then `npm run db:generate && npm run db:migrate`.
4. Connect each service from `.env.example`: Auth.js providers, Stripe (+ webhook),
   R2/S3, Resend, Inngest, and the AI provider keys.
5. Uncomment the wiring in `lib/auth.ts` and add the Route Handlers
   (`app/api/auth`, `app/api/stripe/webhook`, `app/api/inngest`).

Build order follows the spec's 8 milestones: Foundation → Billing → Storyboard →
Character → Animate+Audio → Assemble+Export → Studios → Enterprise+Marketing.

---

## Golden-path walkthrough (demo script)

1. **Landing** → "Start free — 40 credits".
2. **Sign in** with a provider (or magic link).
3. **Dashboard** → "New story".
4. **Story Studio** → paste an idea, pick the *Pitch* template, language, aspect →
   *Generate storyboard* (cost shown: 2 cr).
5. Review the **storyboard grid** (≤ 8s shots, consistent character) → regenerate one shot.
6. Check the **timeline** (clips aligned to VO + music + captions).
7. **Render & export** (cost shown: 8 cr for 1080p) → get a **shareable link** with chapters.

---

## License

Proprietary — © My Story Teller Toon. Not for redistribution.

import type { Metadata } from "next";
import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { Badge } from "@/components/ui/badge";
import { PricingTable } from "@/components/app/pricing-table";
import { CREDIT_COSTS } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for My Story Teller Toon. Subscriptions plus a credit wallet. Trial limits stated up front — no “unlimited” traps.",
};

const FAQ = [
  {
    q: "How do credits work?",
    a: "1 credit = 1 render unit. The exact credit cost of any action is shown before you confirm it — we never silently consume credits. Failed renders are automatically refunded.",
  },
  {
    q: "What happens when I run out of credits?",
    a: "Generation pauses with a clear prompt to top up or upgrade — no surprise charges. You can buy one-time credit packs or move to a higher plan at any time.",
  },
  {
    q: "Is there really no watermark on paid plans?",
    a: "Correct. The Free trial adds a watermark and caps export at 720p; Creator and above remove the watermark and unlock 1080p / 4K. We don't use 'lifetime' or 'unlimited' language unless it's literally true.",
  },
  {
    q: "Can I use my own brand and presenter?",
    a: "Yes. Brand Studio applies your logo, palette, fonts and spokesperson to every shot. Presenter Studio can animate a presenter from a photo — with a stored consent record required for any real person.",
  },
  {
    q: "Do you support SSO for my team?",
    a: "Team and Enterprise plans include SAML 2.0 and OIDC SSO (Okta, Entra, Google Workspace) with domain-based auto-join and role-based access control.",
  },
  {
    q: "Which languages are supported?",
    a: "40 languages at launch, with natural pacing and captions on by default. Voice cloning is available on Pro and above.",
  },
];

export default function PricingPage() {
  const costRows = Object.entries(CREDIT_COSTS);
  return (
    <>
      <SiteNav />
      <main className="aurora pt-[140px]">
        <section className="container-x text-center">
          <Reveal>
            <Badge tone="accent" className="mb-6">
              Transparent by design
            </Badge>
            <h1 className="mx-auto max-w-3xl font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.02]">
              Pricing you can read in one glance.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
              A subscription for monthly credits, plus one-time packs for
              overage. Cost is always shown before you spend.
            </p>
          </Reveal>
        </section>

        <section className="container-x py-16">
          <Reveal>
            <PricingTable />
          </Reveal>
          <p className="mt-6 text-center text-sm text-faint">
            Prices in USD. Local currency &amp; VAT/GST handled automatically at
            checkout via Stripe Tax.
          </p>
        </section>

        {/* Credit cost reference */}
        <section className="container-x py-12">
          <Reveal className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-surface/40 p-7">
            <h2 className="font-display text-2xl">What an action costs</h2>
            <p className="mt-2 text-sm text-muted">
              Every paid step previews its credit cost before you commit.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-2">
              {costRows.map(([action, cost]) => (
                <div
                  key={action}
                  className="flex items-center justify-between border-b border-white/5 pb-2 text-sm"
                >
                  <span className="capitalize text-muted">
                    {action.replace(/([A-Z0-9]+)/g, " $1").trim()}
                  </span>
                  <span className="font-mono text-accent">
                    {cost} cr
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* FAQ */}
        <section className="container-x py-16">
          <Reveal className="mx-auto max-w-3xl">
            <h2 className="text-center font-display text-[clamp(1.8rem,3.5vw,2.6rem)]">
              Questions, answered plainly
            </h2>
            <div className="mt-10 space-y-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-white/10 bg-surface/40 p-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between font-display text-lg">
                    {item.q}
                    <span className="ml-4 text-accent transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

import Link from "next/link";
import { Clapperboard } from "lucide-react";

const cols = [
  {
    title: "Product",
    links: [
      { label: "Story Studio", href: "/studio/story" },
      { label: "Presenter Studio", href: "/studio/presenter" },
      { label: "Brand Studio", href: "/studio/brand" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "AI pitch video", href: "/#studios" },
      { label: "Deck to video", href: "/studio/presenter" },
      { label: "Solution explainer", href: "/#studios" },
      { label: "Customer story", href: "/#studios" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Sample gallery", href: "/s/demo" },
      { label: "Privacy", href: "/#" },
      { label: "Terms", href: "/#" },
      { label: "Trust & safety", href: "/#" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/5 pt-16">
      <div className="container-x grid gap-12 pb-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-ink">
              <Clapperboard size={18} />
            </span>
            <span className="font-display text-lg">My Story Teller Toon</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The storytelling studio for presenters &amp; solution creators. Turn
            an idea, a deck, or a script into a cinematic narrated story.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-xs uppercase tracking-[0.2em] text-faint">
              {c.title}
            </h4>
            <ul className="mt-4 space-y-3">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x flex flex-col items-start justify-between gap-4 border-t border-white/5 py-8 text-sm text-faint md:flex-row md:items-center">
        <p>© {new Date().getFullYear()} My Story Teller Toon. All rights reserved.</p>
        <p>
          Transparent pricing. No “unlimited” bait — trial limits stated up
          front.
        </p>
      </div>
    </footer>
  );
}

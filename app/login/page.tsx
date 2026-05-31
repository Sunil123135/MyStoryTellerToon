import type { Metadata } from "next";
import Link from "next/link";
import { Clapperboard, Mail, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to My Story Teller Toon.",
};

const providers = [
  { id: "google", label: "Continue with Google", glyph: "G" },
  { id: "microsoft-entra-id", label: "Continue with Microsoft", glyph: "⊞" },
  { id: "github", label: "Continue with GitHub", glyph: "" },
  { id: "apple", label: "Continue with Apple", glyph: "" },
];

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Left — form */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-ink">
            <Clapperboard size={18} />
          </span>
          <span className="font-display text-lg">My Story Teller Toon</span>
        </Link>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="font-display text-4xl leading-tight">
            Welcome back.
          </h1>
          <p className="mt-2 text-muted">
            Sign in to turn your next idea into a cinematic story.
          </p>

          <div className="mt-8 space-y-3">
            {providers.map((p) => (
              <Link
                key={p.id}
                href="/dashboard"
                className="flex h-12 items-center justify-center gap-3 rounded-full border border-white/12 bg-surface/60 text-sm font-medium transition-colors hover:border-white/25 hover:bg-elevated"
              >
                {p.glyph && (
                  <span className="font-display text-base">{p.glyph}</span>
                )}
                {p.label}
              </Link>
            ))}
          </div>

          <div className="my-7 flex items-center gap-4 text-xs text-faint">
            <span className="h-px flex-1 bg-white/10" />
            OR
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <form action="/dashboard" className="space-y-3">
            <label className="block">
              <span className="mb-1.5 block text-sm text-muted">
                Email magic link
              </span>
              <div className="flex items-center gap-2 rounded-full border border-white/12 bg-surface/60 px-4">
                <Mail size={16} className="text-faint" />
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-faint"
                />
              </div>
            </label>
            <Button type="submit" className="w-full">
              Send magic link <ArrowRight size={16} />
            </Button>
          </form>

          <Link
            href="/dashboard"
            className="mt-6 flex items-center justify-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <Building2 size={15} /> Sign in with enterprise SSO
          </Link>

          <p className="mt-8 text-center text-xs text-faint">
            By continuing you agree to our Terms &amp; Privacy. SSO accounts are
            managed by your identity provider.
          </p>
        </div>
      </div>

      {/* Right — cinematic panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#3a1d0c,#0b0b0f)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_70%_10%,rgba(255,122,38,0.35),transparent)]" />
        <div className="grain absolute inset-0" />
        <div className="relative flex h-full flex-col justify-end p-14">
          <blockquote className="font-display text-3xl leading-snug">
            “From blank page to a narrated, on-brand film — without leaving the
            browser.”
          </blockquote>
          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-white/50">
            The storytelling studio for presenters &amp; solution creators
          </p>
        </div>
      </div>
    </main>
  );
}

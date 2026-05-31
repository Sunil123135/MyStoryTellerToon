"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clapperboard, LayoutDashboard, Sparkles, Presentation, Palette,
  Users, CreditCard, Settings, LifeBuoy,
} from "lucide-react";
import { CreditBadge } from "@/components/app/credit-badge";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/studio/story", label: "Story Studio", icon: Sparkles },
  { href: "/studio/presenter", label: "Presenter Studio", icon: Presentation },
  { href: "/studio/brand", label: "Brand Studio", icon: Palette },
];

const NAV2 = [
  { href: "/dashboard", label: "Characters", icon: Users },
  { href: "/pricing", label: "Billing & credits", icon: CreditCard },
  { href: "/dashboard", label: "Settings", icon: Settings },
];

export function AppShell({
  children,
  title,
  credits = 962,
}: {
  children: React.ReactNode;
  title: string;
  credits?: number;
}) {
  const pathname = usePathname();
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/5 bg-surface/40 p-4 lg:flex">
        <Link href="/" className="mb-8 flex items-center gap-2.5 px-2 pt-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-ink">
            <Clapperboard size={18} />
          </span>
          <span className="font-display text-[0.95rem] leading-tight">
            My Story Teller
            <br />
            Toon
          </span>
        </Link>

        <nav className="flex-1 space-y-1">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-accent/15 text-accent"
                    : "text-muted hover:bg-white/5 hover:text-ink",
                )}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
          <div className="my-3 h-px bg-white/5" />
          {NAV2.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-ink"
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="rounded-2xl border border-white/10 bg-bg/40 p-4">
          <p className="text-xs text-faint">Creator plan</p>
          <div className="mt-2">
            <CreditBadge balance={credits} />
          </div>
          <Link
            href="/pricing"
            className="mt-3 flex items-center gap-1.5 text-xs text-accent"
          >
            <LifeBuoy size={13} /> Top up credits
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/5 bg-bg/80 px-6 backdrop-blur-xl">
          <h1 className="font-display text-xl">{title}</h1>
          <div className="flex items-center gap-3">
            <CreditBadge balance={credits} className="hidden sm:inline-flex" />
            <ThemeToggle />
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-sm font-medium text-accent">
              M
            </span>
          </div>
        </header>
        <div className="flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}

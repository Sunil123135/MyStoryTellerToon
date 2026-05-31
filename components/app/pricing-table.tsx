import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";

export function PricingTable() {
  return (
    <div className="grid gap-5 lg:grid-cols-3 xl:grid-cols-5">
      {PLANS.map((plan) => (
        <div
          key={plan.id}
          className={cn(
            "relative flex flex-col rounded-2xl border bg-surface/60 p-6 backdrop-blur",
            plan.featured
              ? "border-accent/50 shadow-glow"
              : "border-white/10",
          )}
        >
          {plan.featured && (
            <Badge tone="accent" className="absolute -top-3 left-6">
              Most popular
            </Badge>
          )}
          <h3 className="font-display text-xl">{plan.name}</h3>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="font-display text-4xl">{plan.price}</span>
            <span className="text-sm text-faint">/ {plan.cadence}</span>
          </div>
          <p className="mt-3 min-h-[40px] text-sm text-muted">{plan.blurb}</p>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm">
            <span className="text-accent">
              {plan.monthlyCredits === "custom"
                ? "Custom credits"
                : `${plan.monthlyCredits.toLocaleString()} credits`}
            </span>
            {plan.monthlyCredits !== "custom" && (
              <span className="text-faint"> / month</span>
            )}
          </div>
          <ul className="mt-5 flex-1 space-y-3">
            {plan.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-muted">
                <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                {f}
              </li>
            ))}
          </ul>
          <Button
            href="/login"
            variant={plan.featured ? "primary" : "secondary"}
            className="mt-6 w-full"
          >
            {plan.cta}
          </Button>
        </div>
      ))}
    </div>
  );
}

import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCredits } from "@/lib/utils";

/**
 * CreditBadge — always-visible wallet balance. When `cost` is provided it shows
 * the exact credit cost of an action BEFORE the user commits (anti-dark-pattern).
 */
export function CreditBadge({
  balance,
  cost,
  className,
}: {
  balance: number;
  cost?: number;
  className?: string;
}) {
  const insufficient = cost !== undefined && cost > balance;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium",
        insufficient
          ? "border-red-500/40 bg-red-500/10 text-red-300"
          : "border-accent/30 bg-accent/10 text-accent",
        className,
      )}
      title={
        cost !== undefined
          ? `${cost} credits for this action · ${formatCredits(balance)} available`
          : `${formatCredits(balance)} credits available`
      }
    >
      <Zap size={14} className="fill-current" />
      {cost !== undefined ? (
        <span>
          −{cost}{" "}
          <span className="text-muted">/ {formatCredits(balance)}</span>
        </span>
      ) : (
        <span>{formatCredits(balance)} credits</span>
      )}
    </span>
  );
}

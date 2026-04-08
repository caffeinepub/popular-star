import { Skeleton } from "@/components/ui/skeleton";
import { usePlayerProfile } from "@/hooks/use-game";
import { formatCount, formatMoney } from "@/utils/format";
import { Coins, Gem } from "lucide-react";

export function Header() {
  const { data: profile, isLoading } = usePlayerProfile();

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-lg"
      data-ocid="header"
    >
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {/* Game title */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-lg font-bold font-display text-accent tracking-tight leading-none shrink-0">
            ⭐ Popular Star
          </span>
        </div>

        {/* Currency display */}
        <div className="flex items-center gap-2 shrink-0">
          {/* XP / Level pill */}
          {isLoading ? (
            <Skeleton className="h-7 w-14 rounded-full" />
          ) : (
            <div
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-muted border border-border text-xs font-bold text-accent"
              data-ocid="header-level"
              title={`Level ${profile?.level}`}
            >
              <span className="text-base leading-none">🧑</span>
              <span>Lv {profile?.level ?? 1}</span>
            </div>
          )}

          {/* Gems */}
          {isLoading ? (
            <Skeleton className="h-7 w-20 rounded-full" />
          ) : (
            <div
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-muted border border-border text-xs font-bold text-[oklch(0.72_0.18_260)]"
              data-ocid="header-gems"
              title="Gems"
            >
              <Gem className="w-3.5 h-3.5" />
              <span>{formatCount(profile?.gems ?? 0)}/3K</span>
            </div>
          )}

          {/* Money */}
          {isLoading ? (
            <Skeleton className="h-7 w-24 rounded-full" />
          ) : (
            <div
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/30 text-xs font-bold text-accent"
              data-ocid="header-money"
              title="Money"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>{formatMoney(profile?.money ?? 0)}</span>
            </div>
          )}
        </div>
      </div>

      {/* XP bar */}
      {profile && (
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-accent transition-smooth"
            style={{
              width: `${Math.round((profile.xp / profile.xpToNextLevel) * 100)}%`,
            }}
          />
        </div>
      )}
    </header>
  );
}

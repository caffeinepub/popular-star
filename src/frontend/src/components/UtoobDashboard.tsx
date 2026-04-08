import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  usePlayerProfile,
  useTopChannels,
  useUtoobChannel,
} from "@/hooks/use-game";
import type { TopChannel, UtoobChannel } from "@/types/game";
import { formatCount, formatMoney } from "@/utils/format";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  BarChart2,
  Heart,
  Megaphone,
  Ticket,
  Trash2,
  Trophy,
  Upload,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

type SubView =
  | "main"
  | "topChannels"
  | "analytics"
  | "deleteConfirm"
  | "categorySelect"
  | "giveaway";

interface UtoobDashboardProps {
  onClose: () => void;
  onUploadVideo: () => void;
}

const CONTENT_CATEGORIES = [
  "Gaming",
  "Vlog",
  "Comedy",
  "Educational",
  "Music",
  "Technology",
  "Cooking",
  "Fitness",
];

// ─── Main Dashboard Modal ─────────────────────────────────────────────────────

export function UtoobDashboard({
  onClose,
  onUploadVideo,
}: UtoobDashboardProps) {
  const [subView, setSubView] = useState<SubView>("main");
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [giveawayAmount, setGiveawayAmount] = useState("");

  const { data: channel } = useUtoobChannel();
  const { data: profile } = usePlayerProfile();
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  const uploadSlots = channel?.uploadSlotsAvailable ?? 3;

  async function runAction(key: string, fn: () => Promise<unknown>) {
    setIsLoading(key);
    try {
      await fn();
      await queryClient.invalidateQueries({ queryKey: ["utoobChannel"] });
      await queryClient.invalidateQueries({ queryKey: ["playerProfile"] });
    } catch {
      toast.error("Action failed. Please try again.");
    } finally {
      setIsLoading(null);
    }
  }

  async function handleShoutout() {
    if ((profile?.gems ?? 0) < 5) {
      toast.error("Not enough gems! You need 5 💎");
      return;
    }
    await runAction("shoutout", async () => {
      if (actor) await actor.getShoutout();
      toast.success("📣 Shoutout sent! Your channel is getting noticed.");
    });
  }

  async function handlePromote() {
    if ((profile?.money ?? 0) < 5000) {
      toast.error(`Not enough money! You need ${formatMoney(5000)}`);
      return;
    }
    await runAction("promote", async () => {
      if (actor) await actor.promoteChannel();
      toast.success("🚀 Channel promoted! Expect more subscribers.");
    });
  }

  async function handleConvention() {
    if ((profile?.money ?? 0) < 2000) {
      toast.error(`Not enough money! You need ${formatMoney(2000)}`);
      return;
    }
    await runAction("convention", async () => {
      if (actor) await actor.participateConvention();
      toast.success("🎪 Convention attended! New connections made.");
    });
  }

  async function handleGiveaway() {
    const amt = Number.parseInt(giveawayAmount, 10);
    if (!amt || amt <= 0) {
      toast.error("Enter a valid amount.");
      return;
    }
    await runAction("giveaway", async () => {
      if (actor) await actor.doGiveaway(BigInt(amt));
      toast.success(`🎁 Giveaway of ${formatMoney(amt)} launched!`);
    });
    setSubView("main");
    setGiveawayAmount("");
  }

  async function handleChangeCategory(cat: string) {
    await runAction("category", async () => {
      if (actor) await actor.changeCategory(cat);
      toast.success(`🏷️ Category changed to ${cat}!`);
    });
    setSubView("main");
  }

  async function handleDelete() {
    await runAction("delete", async () => {
      if (actor) await actor.deleteUtoobChannel();
      toast.success("Channel deleted.");
    });
    onClose();
  }

  const dateRegistered = channel
    ? (() => {
        const raw = channel.dateRegistered;
        if (raw) {
          return new Date(Number(raw / BigInt(1_000_000)))
            .getFullYear()
            .toString();
        }
        return "2024";
      })()
    : "2024";

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      data-ocid="utoob-dashboard-overlay"
    >
      <motion.div
        className="w-full max-w-md bg-card border border-border rounded-2xl overflow-hidden shadow-2xl"
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.97 }}
        transition={{ type: "spring", damping: 26, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-muted/40">
          {subView !== "main" ? (
            <button
              type="button"
              onClick={() => setSubView("main")}
              className="p-1 rounded-full hover:bg-border transition-colors shrink-0"
              aria-label="Back to main"
            >
              <X className="w-4 h-4 text-muted-foreground rotate-45" />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xl">▶️</span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-bold font-display text-foreground tracking-wide text-sm uppercase">
              {subView === "main" && "Utoob Dashboard"}
              {subView === "topChannels" && "Top Channels"}
              {subView === "analytics" && "Analytics"}
              {subView === "deleteConfirm" && "Delete Channel"}
              {subView === "categorySelect" && "Change Category"}
              {subView === "giveaway" && "Do a Giveaway"}
            </h3>
            {subView === "main" && (
              <p className="text-xs text-muted-foreground leading-tight">
                Upload videos &amp; gain a following!
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-border transition-colors shrink-0"
            aria-label="Close dashboard"
            data-ocid="utoob-dashboard-close"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="max-h-[72vh] overflow-y-auto">
          <AnimatePresence mode="wait">
            {subView === "main" && (
              <MainView
                key="main"
                channel={channel}
                uploadSlots={uploadSlots}
                dateRegistered={dateRegistered}
                isLoading={isLoading}
                onUploadVideo={onUploadVideo}
                onTopChannels={() => setSubView("topChannels")}
                onShoutout={handleShoutout}
                onPromote={handlePromote}
                onChangeCategory={() => setSubView("categorySelect")}
                onGiveaway={() => setSubView("giveaway")}
                onConvention={handleConvention}
                onAnalytics={() => setSubView("analytics")}
                onDelete={() => setSubView("deleteConfirm")}
              />
            )}
            {subView === "topChannels" && (
              <TopChannelsView key="topChannels" channel={channel} />
            )}
            {subView === "analytics" && (
              <AnalyticsView key="analytics" channel={channel} />
            )}
            {subView === "deleteConfirm" && (
              <DeleteConfirmView
                key="deleteConfirm"
                isLoading={isLoading === "delete"}
                onConfirm={handleDelete}
                onCancel={() => setSubView("main")}
              />
            )}
            {subView === "categorySelect" && (
              <CategorySelectView
                key="categorySelect"
                isLoading={isLoading === "category"}
                currentCategory={"Gaming"}
                onSelect={handleChangeCategory}
              />
            )}
            {subView === "giveaway" && (
              <GiveawayView
                key="giveaway"
                amount={giveawayAmount}
                isLoading={isLoading === "giveaway"}
                onChange={setGiveawayAmount}
                onSubmit={handleGiveaway}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Action Buttons View ─────────────────────────────────────────────────

function MainView({
  channel,
  uploadSlots,
  dateRegistered,
  isLoading,
  onUploadVideo,
  onTopChannels,
  onShoutout,
  onPromote,
  onChangeCategory,
  onGiveaway,
  onConvention,
  onAnalytics,
  onDelete,
}: {
  channel: UtoobChannel | undefined;
  uploadSlots: number;
  dateRegistered: string;
  isLoading: string | null;
  onUploadVideo: () => void;
  onTopChannels: () => void;
  onShoutout: () => void;
  onPromote: () => void;
  onChangeCategory: () => void;
  onGiveaway: () => void;
  onConvention: () => void;
  onAnalytics: () => void;
  onDelete: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      className="p-4 space-y-3"
    >
      {/* Channel info row */}
      <div className="game-panel p-3 space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Category</span>
          <Badge
            variant="outline"
            className="text-accent border-accent/40 font-semibold text-xs"
          >
            {channel?.category ?? "Gaming"}
          </Badge>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Date Registered</span>
          <span className="font-medium text-foreground">{dateRegistered}</span>
        </div>
        <p className="text-xs text-muted-foreground italic pt-1 border-t border-border mt-1">
          📅 You will receive this year's total earnings next year!
        </p>
      </div>

      {/* Action buttons */}
      <div className="space-y-2" data-ocid="utoob-dashboard-actions">
        <DashAction
          icon={<Upload className="w-4 h-4" />}
          label="Upload a video"
          iconBg="bg-[var(--chart-1,oklch(0.72_0.19_142))]/20"
          iconColor="text-[oklch(0.72_0.19_142)]"
          onClick={onUploadVideo}
          disabled={uploadSlots <= 0}
          badge={
            <Badge className="bg-[oklch(0.72_0.19_142)]/20 text-[oklch(0.72_0.19_142)] border-[oklch(0.72_0.19_142)]/40 text-xs">
              {uploadSlots} left
            </Badge>
          }
          data-ocid="action-upload"
        />
        <DashAction
          icon={<Trophy className="w-4 h-4" />}
          label="Top Channels"
          iconBg="bg-accent/20"
          iconColor="text-accent"
          onClick={onTopChannels}
          data-ocid="action-top-channels"
        />
        <DashAction
          icon={<Megaphone className="w-4 h-4" />}
          label="Get a Shoutout"
          iconBg="bg-primary/20"
          iconColor="text-primary"
          onClick={onShoutout}
          loading={isLoading === "shoutout"}
          badge={<span className="text-xs text-muted-foreground">5 💎</span>}
          data-ocid="action-shoutout"
        />
        <DashAction
          icon={<Megaphone className="w-4 h-4" />}
          label="Promote channel"
          iconBg="bg-destructive/20"
          iconColor="text-destructive"
          onClick={onPromote}
          loading={isLoading === "promote"}
          badge={
            <span className="text-xs text-muted-foreground">
              {formatMoney(5000)}
            </span>
          }
          data-ocid="action-promote"
        />
        <DashAction
          icon={<Ticket className="w-4 h-4" />}
          label="Change category"
          iconBg="bg-accent/20"
          iconColor="text-accent"
          onClick={onChangeCategory}
          data-ocid="action-category"
        />
        <DashAction
          icon={<Heart className="w-4 h-4" />}
          label="Do a giveaway"
          iconBg="bg-[oklch(0.68_0.18_295)]/20"
          iconColor="text-[oklch(0.68_0.18_295)]"
          onClick={onGiveaway}
          data-ocid="action-giveaway"
        />
        <DashAction
          icon={<Users className="w-4 h-4" />}
          label="Participate in convention"
          iconBg="bg-[oklch(0.72_0.18_260)]/20"
          iconColor="text-[oklch(0.72_0.18_260)]"
          onClick={onConvention}
          loading={isLoading === "convention"}
          badge={
            <span className="text-xs text-muted-foreground">
              {formatMoney(2000)}
            </span>
          }
          data-ocid="action-convention"
        />
        <DashAction
          icon={<BarChart2 className="w-4 h-4" />}
          label="Analytics"
          iconBg="bg-accent/20"
          iconColor="text-accent"
          onClick={onAnalytics}
          data-ocid="action-analytics"
        />
        <DashAction
          icon={<Trash2 className="w-4 h-4" />}
          label="Delete channel"
          iconBg="bg-destructive/20"
          iconColor="text-destructive"
          labelColor="text-destructive"
          onClick={onDelete}
          data-ocid="action-delete"
        />
      </div>
    </motion.div>
  );
}

// ─── DashAction Button ────────────────────────────────────────────────────────

function DashAction({
  icon,
  label,
  iconBg,
  iconColor,
  labelColor,
  onClick,
  disabled,
  loading,
  badge,
  "data-ocid": dataOcid,
}: {
  icon: React.ReactNode;
  label: string;
  iconBg: string;
  iconColor: string;
  labelColor?: string;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  badge?: React.ReactNode;
  "data-ocid"?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      data-ocid={dataOcid}
      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/40 border border-border hover:border-border/80 hover:bg-muted/70 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed group"
    >
      <div
        className={`w-8 h-8 rounded-lg ${iconBg} ${iconColor} flex items-center justify-center shrink-0 transition-smooth group-hover:scale-110`}
      >
        {loading ? (
          <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          icon
        )}
      </div>
      <span
        className={`flex-1 text-sm font-semibold text-left ${labelColor ?? "text-foreground"}`}
      >
        {label}
      </span>
      {badge && <div className="shrink-0">{badge}</div>}
    </button>
  );
}

// ─── Top Channels View ────────────────────────────────────────────────────────

function TopChannelsView({ channel }: { channel: UtoobChannel | undefined }) {
  const { data: topChannels = [], isLoading } = useTopChannels();

  const FALLBACK_CHANNELS: TopChannel[] = [
    {
      rank: 1,
      channelName: "MegaStar Gaming",
      subscribers: 4_200_000,
      platform: "utoob",
    },
    {
      rank: 2,
      channelName: "Vlog Life",
      subscribers: 1_800_000,
      platform: "utoob",
    },
    {
      rank: 3,
      channelName: "TechWave",
      subscribers: 980_000,
      platform: "utoob",
    },
    {
      rank: 4,
      channelName: "Comedy Central Hub",
      subscribers: 750_000,
      platform: "utoob",
    },
    {
      rank: 5,
      channelName: "MusicBeat",
      subscribers: 620_000,
      platform: "utoob",
    },
    { rank: 6, channelName: "EduPro", subscribers: 510_000, platform: "utoob" },
    {
      rank: 7,
      channelName: "Gaming Universe",
      subscribers: 430_000,
      platform: "utoob",
    },
    {
      rank: 8,
      channelName: "DailyVlogs",
      subscribers: 310_000,
      platform: "utoob",
    },
    {
      rank: 9,
      channelName: "CookingMaster",
      subscribers: 240_000,
      platform: "utoob",
    },
    {
      rank: 10,
      channelName: "FitLife",
      subscribers: 180_000,
      platform: "utoob",
    },
  ];

  const list = topChannels.length > 0 ? topChannels : FALLBACK_CHANNELS;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-4 space-y-2"
      data-ocid="top-channels-view"
    >
      {isLoading
        ? (["s1", "s2", "s3", "s4", "s5"] as const).map((key) => (
            <div key={key} className="h-12 rounded-xl shimmer" />
          ))
        : list.slice(0, 10).map((ch, idx) => {
            const isPlayer = channel && ch.channelName === channel.name;
            return (
              <motion.div
                key={ch.channelName}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-smooth ${
                  isPlayer
                    ? "bg-accent/10 border-accent/40 glow-accent"
                    : "bg-muted/40 border-border"
                }`}
                data-ocid={`top-channel-${idx + 1}`}
              >
                <span
                  className={`text-sm font-bold w-6 text-center shrink-0 ${
                    idx === 0
                      ? "text-accent"
                      : idx === 1
                        ? "text-muted-foreground"
                        : idx === 2
                          ? "text-[var(--chart-2,oklch(0.65_0.22_15))]"
                          : "text-muted-foreground"
                  }`}
                >
                  #{ch.rank}
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-semibold truncate ${isPlayer ? "text-accent" : "text-foreground"}`}
                  >
                    {ch.channelName}
                    {isPlayer && (
                      <span className="ml-1.5 text-xs font-normal text-accent/70">
                        (You)
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {ch.platform === "utoob" ? "▶️" : "📸"} {ch.platform}
                  </p>
                </div>
                <span className="text-sm font-bold text-accent shrink-0">
                  {formatCount(ch.subscribers)}
                </span>
              </motion.div>
            );
          })}
    </motion.div>
  );
}

// ─── Analytics View ───────────────────────────────────────────────────────────

function AnalyticsView({ channel }: { channel: UtoobChannel | undefined }) {
  const totalVideos = channel?.videos.length ?? 0;
  const totalViews = channel?.videos.reduce((sum, v) => sum + v.views, 0) ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-4 space-y-3"
      data-ocid="analytics-view"
    >
      <div className="grid grid-cols-2 gap-3">
        {[
          {
            label: "Subscribers",
            value: formatCount(channel?.subscribers ?? 0),
            color: "oklch(0.72 0.19 142)",
          },
          {
            label: "Total Likes",
            value: formatCount(channel?.totalLikes ?? 0),
            color: "oklch(0.75 0.18 60)",
          },
          {
            label: "Total Dislikes",
            value: formatCount(channel?.totalDislikes ?? 0),
            color: "oklch(0.65 0.22 15)",
          },
          {
            label: "Comments",
            value: formatCount(channel?.totalComments ?? 0),
            color: "oklch(0.72 0.18 260)",
          },
          {
            label: "Videos",
            value: String(totalVideos),
            color: "oklch(0.75 0.18 60)",
          },
          {
            label: "Total Views",
            value: formatCount(totalViews),
            color: "oklch(0.72 0.19 142)",
          },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="game-panel p-3"
            style={{ borderColor: `${color}33` }}
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">
              {label}
            </p>
            <p className="font-bold font-display text-lg" style={{ color }}>
              {value}
            </p>
          </div>
        ))}
      </div>
      <div className="game-panel p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
          Engagement Rate
        </p>
        <div className="space-y-2">
          {[
            {
              label: "Likes ratio",
              val: channel
                ? (channel.totalLikes /
                    Math.max(channel.totalLikes + channel.totalDislikes, 1)) *
                  100
                : 96,
              color: "bg-[oklch(0.72_0.19_142)]",
            },
            {
              label: "Sponsor rate",
              val: Math.min((channel?.sponsorships ?? 12) * 5, 100),
              color: "bg-[oklch(0.68_0.18_295)]",
            },
          ].map(({ label, val, color }) => (
            <div key={label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">{label}</span>
                <span className="text-foreground font-semibold">
                  {val.toFixed(1)}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-smooth ${color}`}
                  style={{ width: `${val}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Delete Confirm View ──────────────────────────────────────────────────────

function DeleteConfirmView({
  isLoading,
  onConfirm,
  onCancel,
}: { isLoading: boolean; onConfirm: () => void; onCancel: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="p-6 text-center space-y-4"
      data-ocid="delete-confirm-view"
    >
      <div className="w-14 h-14 mx-auto rounded-full bg-destructive/20 flex items-center justify-center">
        <AlertTriangle className="w-7 h-7 text-destructive" />
      </div>
      <div>
        <h4 className="font-bold font-display text-foreground text-base">
          Delete Channel?
        </h4>
        <p className="text-sm text-muted-foreground mt-1">
          This action is permanent. All videos, subscribers, and earnings
          history will be lost.
        </p>
      </div>
      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={onCancel}
          data-ocid="delete-cancel"
        >
          Cancel
        </Button>
        <Button
          variant="destructive"
          className="flex-1"
          onClick={onConfirm}
          disabled={isLoading}
          data-ocid="delete-confirm"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : (
            "Delete"
          )}
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Category Select View ─────────────────────────────────────────────────────

function CategorySelectView({
  currentCategory,
  isLoading,
  onSelect,
}: {
  currentCategory: string;
  isLoading: boolean;
  onSelect: (cat: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-4 space-y-2"
      data-ocid="category-select-view"
    >
      {CONTENT_CATEGORIES.map((cat) => {
        const isActive = cat === currentCategory;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            disabled={isLoading || isActive}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-smooth ${
              isActive
                ? "bg-accent/10 border-accent/40 text-accent cursor-default"
                : "bg-muted/40 border-border hover:border-accent/30 hover:bg-muted/70 text-foreground"
            }`}
            data-ocid={`category-${cat.toLowerCase()}`}
          >
            <span className="font-medium text-sm">{cat}</span>
            {isActive && (
              <Badge className="bg-accent/20 text-accent border-accent/30 text-xs">
                Current
              </Badge>
            )}
          </button>
        );
      })}
    </motion.div>
  );
}

// ─── Giveaway View ────────────────────────────────────────────────────────────

function GiveawayView({
  amount,
  isLoading,
  onChange,
  onSubmit,
}: {
  amount: string;
  isLoading: boolean;
  onChange: (v: string) => void;
  onSubmit: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-6 space-y-4"
      data-ocid="giveaway-view"
    >
      <p className="text-sm text-muted-foreground text-center">
        Give money to your fans to boost engagement and gain subscribers!
      </p>
      <div className="space-y-1.5">
        <label
          htmlFor="giveaway-amount"
          className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
        >
          Amount ($)
        </label>
        <input
          id="giveaway-amount"
          type="number"
          min={1}
          value={amount}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. 10000"
          className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 transition-smooth text-sm"
          data-ocid="giveaway-amount-input"
        />
        {amount && (
          <p className="text-xs text-accent">
            {formatMoney(Number.parseInt(amount, 10) || 0)}
          </p>
        )}
      </div>
      <Button
        className="w-full font-bold"
        onClick={onSubmit}
        disabled={!amount || isLoading}
        data-ocid="giveaway-submit"
      >
        {isLoading ? (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        ) : (
          <Heart className="w-4 h-4 mr-2" />
        )}
        Launch Giveaway
      </Button>
    </motion.div>
  );
}

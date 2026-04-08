import { createActor } from "@/backend";
import { UtoobDashboard } from "@/components/UtoobDashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { usePlayerProfile, useUtoobChannel } from "@/hooks/use-game";
import type { UtoobChannel, Video } from "@/types/game";
import { formatCount } from "@/utils/format";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BarChart2,
  CheckCircle2,
  ChevronLeft,
  Eye,
  Flame,
  MessageCircle,
  MoreHorizontal,
  Plus,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ─── Seeded extra videos for richer display ───────────────────────────────────
const EXTRA_VIDEOS: Video[] = [
  {
    id: "v3",
    title: "Ultimate Gaming Setup Tour 2025",
    thumbnail: "",
    views: 87_500,
    likes: 32_100,
    dislikes: 420,
    comments: 2_800,
    uploadedAt: BigInt(Date.now() - 2 * 86_400_000) * BigInt(1_000_000),
  },
  {
    id: "v4",
    title: "Pro Tips: Win Every Ranked Match",
    thumbnail: "",
    views: 210_000,
    likes: 58_400,
    dislikes: 1_200,
    comments: 6_700,
    uploadedAt: BigInt(Date.now() - 3 * 86_400_000) * BigInt(1_000_000),
  },
  {
    id: "v5",
    title: "Unboxing the Latest Gaming Gear",
    thumbnail: "",
    views: 34_200,
    likes: 9_800,
    dislikes: 180,
    comments: 740,
    uploadedAt: BigInt(Date.now() - 5 * 86_400_000) * BigInt(1_000_000),
  },
];

const VIDEO_CATEGORIES: Record<string, string> = {
  v1: "Gaming",
  v2: "Top Lists",
  v3: "Lifestyle",
  v4: "Tutorial",
  v5: "Tech",
};

const VIDEO_SPONSORSHIP: Record<string, number> = {
  v1: 12,
  v2: 28,
  v3: 8,
  v4: 45,
  v5: 6,
};

const TRENDING_IDS = new Set(["v2", "v4"]);

// ─── Main Page ────────────────────────────────────────────────────────────────

export function UtoobPage() {
  const [dashOpen, setDashOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const navigate = useNavigate();

  const { data: channel, isLoading: chanLoading } = useUtoobChannel();
  const { data: profile } = usePlayerProfile();

  const allVideos = channel ? [...channel.videos, ...EXTRA_VIDEOS] : [];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Utoob-branded header */}
      <header
        className="sticky top-0 z-50 bg-card border-b border-border shadow-lg"
        data-ocid="utoob-header"
      >
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>
          {/* Utoob title */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-md">
              <svg
                viewBox="0 0 24 24"
                fill="white"
                className="w-5 h-5"
                aria-hidden="true"
                role="img"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="text-2xl font-black font-display tracking-tight text-accent">
              Utoob
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDashOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted border border-border text-xs font-semibold hover:border-accent/50 transition-smooth"
            aria-label="Open game dashboard"
            data-ocid="dashboard-trigger"
          >
            <BarChart2 className="w-3.5 h-3.5 text-accent" />
            <span className="text-foreground">Dashboard</span>
          </button>
        </div>
      </header>

      {/* Scrollable main content */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-3 py-3 pb-24 space-y-3">
        {/* MY UTOOB HUB label */}
        <motion.div
          className="game-panel px-4 py-2 text-center"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="stat-label text-[10px] tracking-[0.2em]">
            My Utoob Hub
          </p>
        </motion.div>

        {chanLoading ? (
          <ChannelSkeleton />
        ) : channel ? (
          <>
            {/* Channel stat strip */}
            <ChannelStatStrip channel={channel} profile={profile} />

            {/* Video list */}
            <div className="space-y-3" data-ocid="video-list">
              {allVideos.map((video, i) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <VideoCard video={video} />
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <CreateChannelPrompt onOpen={() => setCreateOpen(true)} />
        )}
      </main>

      {/* Fixed bottom nav */}
      <BottomNav onDashboard={() => setDashOpen(true)} />

      {/* Utoob Dashboard modal */}
      <AnimatePresence>
        {dashOpen && (
          <UtoobDashboard
            onClose={() => setDashOpen(false)}
            onUploadVideo={() => {
              setDashOpen(false);
              navigate({ to: "/upload-video" });
            }}
          />
        )}
      </AnimatePresence>

      {/* Create channel modal */}
      <AnimatePresence>
        {createOpen && (
          <CreateChannelModal onClose={() => setCreateOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Channel Stat Strip ────────────────────────────────────────────────────────

function ChannelStatStrip({
  channel,
  profile,
}: {
  channel: UtoobChannel;
  profile: ReturnType<typeof usePlayerProfile>["data"];
}) {
  return (
    <motion.div
      className="game-panel p-4 space-y-3"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      data-ocid="channel-stat-strip"
    >
      {/* Channel name + checkmark */}
      <div className="flex items-center gap-2">
        <div className="w-14 h-14 rounded-2xl bg-muted border border-border flex items-center justify-center text-3xl shrink-0">
          {channel.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Channel Name
            </p>
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[var(--color-chart-1,oklch(0.72_0.19_142))]" />
          </div>
          <p className="text-xl font-black font-display text-foreground truncate">
            {channel.name}
          </p>
        </div>
      </div>

      {/* Badge row: videos, subscribers, rank */}
      <div className="flex flex-wrap gap-2">
        <Badge className="rounded-full px-3 py-0.5 text-xs font-bold border text-accent border-accent/40 bg-card">
          🎬 {channel.videos.length + EXTRA_VIDEOS.length} Videos
        </Badge>
        <Badge className="rounded-full px-3 py-0.5 text-xs font-bold border text-[var(--chart-1,oklch(0.72_0.19_142))] border-[var(--chart-1,oklch(0.72_0.19_142))]/40 bg-card">
          👥 {formatCount(channel.subscribers)} Subscribers
        </Badge>
        {profile && (
          <Badge className="rounded-full px-3 py-0.5 text-xs font-bold border text-accent border-accent/40 bg-accent/10">
            🏆 #{channel.rank ?? 1} Rank
          </Badge>
        )}
      </div>
    </motion.div>
  );
}

// ─── Video Card ────────────────────────────────────────────────────────────────

function VideoCard({ video }: { video: Video }) {
  const category = VIDEO_CATEGORIES[video.id] ?? "General";
  const sponsorship = VIDEO_SPONSORSHIP[video.id] ?? 0;
  const isTrending = TRENDING_IDS.has(video.id);

  return (
    <div
      className="game-panel overflow-hidden"
      data-ocid={`video-card-${video.id}`}
    >
      <div className="p-4 space-y-3">
        {/* Title row */}
        <div className="flex items-start justify-between gap-2">
          <p className="font-bold text-foreground text-base leading-snug flex-1 min-w-0">
            {video.title}
          </p>
          <div className="flex items-center gap-1.5 shrink-0">
            {isTrending && (
              <span
                className="flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: "oklch(0.65 0.22 15 / 0.2)",
                  color: "oklch(0.75 0.22 30)",
                  border: "1px solid oklch(0.65 0.22 15 / 0.4)",
                }}
              >
                <Flame className="w-3 h-3" />
                HOT
              </span>
            )}
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{
                color: "oklch(0.75 0.18 60)",
                background: "oklch(0.75 0.18 60 / 0.12)",
                border: "1px solid oklch(0.75 0.18 60 / 0.3)",
              }}
            >
              {category}
            </span>
          </div>
        </div>

        {/* Views row */}
        <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
          <Eye className="w-3.5 h-3.5" />
          <span className="font-semibold text-foreground">
            {formatCount(video.views)}
          </span>
          <span>views</span>
        </div>

        {/* Engagement pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <EngagePill
            icon={<ThumbsUp className="w-3 h-3" />}
            value={formatCount(video.likes)}
            color="oklch(0.72 0.19 142)"
            bg="oklch(0.72 0.19 142 / 0.15)"
          />
          <EngagePill
            icon={<ThumbsDown className="w-3 h-3" />}
            value={formatCount(video.dislikes)}
            color="oklch(0.65 0.22 15)"
            bg="oklch(0.65 0.22 15 / 0.15)"
          />
          <EngagePill
            icon={<MessageCircle className="w-3 h-3" />}
            value={formatCount(video.comments)}
            color="oklch(0.55 0 0)"
            bg="oklch(0.22 0.03 250)"
          />
        </div>
      </div>

      {/* Sponsorship revenue bar */}
      {sponsorship > 0 && (
        <div
          className="px-4 py-2 flex items-center gap-2"
          style={{
            background: "oklch(0.68 0.18 295 / 0.25)",
            borderTop: "1px solid oklch(0.68 0.18 295 / 0.3)",
          }}
        >
          <span
            className="text-xs font-bold"
            style={{ color: "oklch(0.82 0.14 295)" }}
          >
            Sponsorship revenue:
          </span>
          <span
            className="text-xs font-black"
            style={{ color: "oklch(0.88 0.12 295)" }}
          >
            ${sponsorship}k
          </span>
        </div>
      )}
    </div>
  );
}

function EngagePill({
  icon,
  value,
  color,
  bg,
}: {
  icon: React.ReactNode;
  value: string;
  color: string;
  bg: string;
}) {
  return (
    <span
      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold"
      style={{ color, background: bg, border: `1px solid ${color}44` }}
    >
      {icon}
      {value}
    </span>
  );
}

// ─── Create Channel Prompt ────────────────────────────────────────────────────

function CreateChannelPrompt({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      className="game-panel p-8 flex flex-col items-center gap-4 text-center"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      data-ocid="create-channel-prompt"
    >
      <div className="w-20 h-20 rounded-3xl bg-muted border border-border flex items-center justify-center text-4xl">
        ▶️
      </div>
      <div>
        <p className="font-black font-display text-xl text-foreground">
          Start Your Channel
        </p>
        <p className="text-muted-foreground text-sm mt-1">
          Create your Utoob channel and begin your journey to stardom
        </p>
      </div>
      <Button
        onClick={onOpen}
        className="game-button game-button-accent px-8"
        style={{
          background: "oklch(0.75 0.18 60)",
          color: "oklch(0.10 0.01 250)",
        }}
        data-ocid="create-channel-btn"
      >
        <Plus className="w-4 h-4 mr-2" />
        Create Channel
      </Button>
    </motion.div>
  );
}

// ─── Create Channel Modal ─────────────────────────────────────────────────────

function CreateChannelModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  async function handleLaunch() {
    if (!name.trim() || !category) return;
    setIsCreating(true);
    try {
      if (actor) {
        await actor.createUtoobChannel(name.trim(), category);
      }
      await queryClient.invalidateQueries({ queryKey: ["utoobChannel"] });
      onClose();
    } catch {
      // toast handled upstream if needed
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      data-ocid="create-channel-modal"
    >
      <motion.div
        className="w-full max-w-md bg-card border border-border rounded-2xl overflow-hidden shadow-2xl"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-muted/40">
          <h3 className="font-bold font-display text-foreground tracking-wide uppercase text-sm">
            Create Channel
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-border transition-colors"
            aria-label="Close"
            data-ocid="create-channel-close"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="channel-name"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Channel Name
            </Label>
            <Input
              id="channel-name"
              placeholder="e.g. Gaming Pro"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-input border-border"
              data-ocid="channel-name-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Category
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger
                className="bg-input border-border"
                data-ocid="channel-category-select"
              >
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {[
                  "Gaming",
                  "Vlogging",
                  "Tech",
                  "Music",
                  "Sports",
                  "Education",
                  "Comedy",
                ].map((cat) => (
                  <SelectItem key={cat} value={cat.toLowerCase()}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            className="w-full font-bold bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50"
            disabled={!name.trim() || !category || isCreating}
            onClick={handleLaunch}
            data-ocid="confirm-create-channel"
          >
            {isCreating ? (
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
            ) : null}
            Launch Channel
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Channel Skeleton ─────────────────────────────────────────────────────────

function ChannelSkeleton() {
  return (
    <div className="space-y-3">
      <div className="game-panel p-4 space-y-3">
        <div className="flex items-center gap-3">
          <Skeleton className="w-14 h-14 rounded-2xl" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-6 w-36" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-28 rounded-full" />
        </div>
      </div>
      {[1, 2, 3].map((i) => (
        <div key={i} className="game-panel p-4 space-y-3">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-3 w-20" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Bottom Navigation ────────────────────────────────────────────────────────

function BottomNav({ onDashboard }: { onDashboard: () => void }) {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border"
      data-ocid="bottom-nav"
    >
      <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Utoob icon */}
        <div className="flex flex-col items-center gap-0.5 min-w-[60px]">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow">
            <svg
              viewBox="0 0 24 24"
              fill="white"
              className="w-5 h-5"
              aria-hidden="true"
              role="img"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="text-[10px] text-muted-foreground font-medium">
            Utoob
          </span>
        </div>

        {/* Dashboard center button */}
        <button
          type="button"
          onClick={onDashboard}
          className="flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-smooth hover:scale-105 active:scale-95 shadow-lg"
          style={{
            background: "oklch(0.75 0.18 60)",
            color: "oklch(0.10 0.01 250)",
          }}
          data-ocid="bottom-dashboard-btn"
        >
          <BarChart2 className="w-4 h-4" />
          Dashboard
        </button>

        {/* More menu */}
        <div className="relative min-w-[60px] flex justify-end">
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:border-accent/50 transition-smooth"
            aria-label="More options"
            data-ocid="more-menu-btn"
          >
            <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
          </button>
          <AnimatePresence>
            {moreOpen && (
              <motion.div
                className="absolute bottom-12 right-0 bg-card border border-border rounded-xl shadow-2xl overflow-hidden min-w-[140px]"
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                data-ocid="more-menu"
              >
                {[
                  { label: "🏆 Leaderboard", id: "menu-leaderboard" },
                  { label: "⚙️ Settings", id: "menu-settings" },
                  { label: "📊 Analytics", id: "menu-analytics" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="w-full px-4 py-2.5 text-sm text-left text-foreground hover:bg-muted transition-colors font-medium"
                    onClick={() => setMoreOpen(false)}
                    data-ocid={item.id}
                  >
                    {item.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
}

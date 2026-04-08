import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useUtoobChannel } from "@/hooks/use-game";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Plus, Trash2, Upload } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

const CONTENT_TYPES = [
  "Comedy",
  "Dark Comedy",
  "Parody",
  "Gaming",
  "Music",
  "Vlog",
  "Educational",
] as const;

interface Sponsor {
  id: string;
  name: string;
  revenue: string;
}

// ─── Upload Video Page ────────────────────────────────────────────────────────

export function UploadVideoPage() {
  const [title, setTitle] = useState("");
  const [clickbait, setClickbait] = useState(false);
  const [contentType, setContentType] = useState<string>("Gaming");
  const [productionHours, setProductionHours] = useState(4);
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [ads, setAds] = useState<Sponsor[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const { data: channel } = useUtoobChannel();
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const uploadSlots = channel?.uploadSlotsAvailable ?? 3;

  async function handleUpload() {
    if (!title.trim()) {
      toast.error("Please enter a video title.");
      return;
    }
    if (uploadSlots <= 0) {
      toast.error("No upload slots remaining this period.");
      return;
    }
    setIsUploading(true);
    try {
      if (actor) {
        await actor.uploadVideo(
          title.trim(),
          contentType,
          clickbait,
          BigInt(productionHours),
        );
      }
      await queryClient.invalidateQueries({ queryKey: ["utoobChannel"] });
      await queryClient.invalidateQueries({ queryKey: ["playerProfile"] });
      toast.success(
        "🎬 Video uploaded successfully! Sit back and watch the views roll in.",
      );
      navigate({ to: "/utoob" });
    } catch {
      toast.error("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  }

  function addSponsor() {
    setSponsors((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: "", revenue: "" },
    ]);
  }

  function updateSponsor(id: string, field: "name" | "revenue", value: string) {
    setSponsors((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
  }

  function removeSponsor(id: string) {
    setSponsors((prev) => prev.filter((s) => s.id !== id));
  }

  function addAd() {
    setAds((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: "", revenue: "" },
    ]);
  }

  function updateAd(id: string, field: "name" | "revenue", value: string) {
    setAds((prev) =>
      prev.map((a) => (a.id === id ? { ...a, [field]: value } : a)),
    );
  }

  function removeAd(id: string) {
    setAds((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Page Header */}
      <div className="sticky top-0 z-40 bg-card border-b border-border shadow-lg">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/utoob" })}
            className="p-2 rounded-full hover:bg-muted transition-colors"
            aria-label="Go back"
          >
            <span className="text-muted-foreground text-lg leading-none">
              ←
            </span>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xl">🎥</span>
            <h1 className="font-bold font-display text-foreground text-base">
              Upload Video
            </h1>
          </div>
          <div className="ml-auto">
            <Badge
              variant="outline"
              className="text-xs border-[oklch(0.72_0.19_142)]/40 text-[oklch(0.72_0.19_142)]"
            >
              {uploadSlots} uploads left
            </Badge>
          </div>
        </div>
      </div>

      {/* Form */}
      <main
        className="flex-1 w-full max-w-2xl mx-auto px-4 py-6 space-y-5"
        data-ocid="upload-video-page"
      >
        {/* Title */}
        <motion.div
          className="space-y-1.5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <label
            htmlFor="video-title"
            className="text-xs font-semibold uppercase tracking-widest text-accent"
          >
            Video Title *
          </label>
          <input
            id="video-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter an eye-catching title..."
            maxLength={120}
            className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/60 transition-smooth text-sm font-medium"
            data-ocid="video-title-input"
          />
        </motion.div>

        {/* Clickbait Toggle */}
        <motion.div
          className="game-panel px-4 py-3 flex items-center justify-between"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div>
            <Label
              htmlFor="clickbait-switch"
              className="font-semibold text-sm text-foreground cursor-pointer"
            >
              Use Clickbait
            </Label>
            <p className="text-xs text-muted-foreground mt-0.5">
              Boost views with a more sensational title
            </p>
          </div>
          <Switch
            id="clickbait-switch"
            checked={clickbait}
            onCheckedChange={setClickbait}
            className="data-[state=checked]:bg-accent"
            data-ocid="clickbait-toggle"
          />
        </motion.div>

        {/* Content Type */}
        <motion.div
          className="space-y-1.5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Content Type
          </span>
          <Select value={contentType} onValueChange={setContentType}>
            <SelectTrigger
              className="w-full bg-card border-border text-foreground h-11 rounded-xl"
              data-ocid="content-type-select"
            >
              <SelectValue placeholder="Select content type" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {CONTENT_TYPES.map((ct) => (
                <SelectItem
                  key={ct}
                  value={ct}
                  className="text-foreground focus:bg-muted focus:text-foreground"
                >
                  {ct}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </motion.div>

        {/* Production Time Slider */}
        <motion.div
          className="game-panel p-4 space-y-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              Production Time
            </span>
            <Badge className="bg-accent/20 text-accent border-accent/30 font-bold">
              {productionHours}h
            </Badge>
          </div>
          <Slider
            min={1}
            max={24}
            step={1}
            value={[productionHours]}
            onValueChange={([val]) => setProductionHours(val)}
            className="[&_.slider-track]:bg-muted [&_.slider-range]:bg-accent [&_.slider-thumb]:border-accent [&_.slider-thumb]:bg-background"
            data-ocid="production-hours-slider"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1h (Quick)</span>
            <span>12h (Standard)</span>
            <span>24h (Premium)</span>
          </div>
        </motion.div>

        {/* Sponsors */}
        <motion.div
          className="space-y-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              Sponsors
            </span>
            <button
              type="button"
              onClick={addSponsor}
              className="flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent/80 transition-colors"
              data-ocid="add-sponsor-btn"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
          <div className="space-y-2" data-ocid="sponsors-list">
            {sponsors.length === 0 ? (
              <p className="text-xs text-muted-foreground italic py-2">
                No sponsors added yet.
              </p>
            ) : (
              sponsors.map((s, idx) => (
                <SponsorRow
                  key={s.id}
                  item={s}
                  index={idx}
                  onUpdate={(field, val) => updateSponsor(s.id, field, val)}
                  onRemove={() => removeSponsor(s.id)}
                />
              ))
            )}
          </div>
        </motion.div>

        {/* Ads */}
        <motion.div
          className="space-y-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">
              Ads
            </span>
            <button
              type="button"
              onClick={addAd}
              className="flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent/80 transition-colors"
              data-ocid="add-ad-btn"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
          <div className="space-y-2" data-ocid="ads-list">
            {ads.length === 0 ? (
              <p className="text-xs text-muted-foreground italic py-2">
                No ads added yet.
              </p>
            ) : (
              ads.map((a, idx) => (
                <SponsorRow
                  key={a.id}
                  item={a}
                  index={idx}
                  onUpdate={(field, val) => updateAd(a.id, field, val)}
                  onRemove={() => removeAd(a.id)}
                />
              ))
            )}
          </div>
        </motion.div>

        {/* Upload Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="pb-6"
        >
          <Button
            onClick={handleUpload}
            disabled={!title.trim() || uploadSlots <= 0 || isUploading}
            className="w-full h-14 text-base font-bold font-display rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 glow-accent transition-smooth disabled:opacity-50"
            data-ocid="upload-video-btn"
          >
            {isUploading ? (
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
            ) : (
              <Upload className="w-5 h-5 mr-2" />
            )}
            Upload video
            <Badge className="ml-2 bg-[oklch(0.72_0.19_142)]/30 text-[oklch(0.72_0.19_142)] border-[oklch(0.72_0.19_142)]/40 text-xs">
              {uploadSlots} left
            </Badge>
          </Button>
          {uploadSlots <= 0 && (
            <p className="text-xs text-destructive text-center mt-2">
              No upload slots remaining. Wait until next period.
            </p>
          )}
        </motion.div>
      </main>
    </div>
  );
}

// ─── Sponsor Row ──────────────────────────────────────────────────────────────

function SponsorRow({
  item,
  index,
  onUpdate,
  onRemove,
}: {
  item: Sponsor;
  index: number;
  onUpdate: (field: "name" | "revenue", val: string) => void;
  onRemove: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="flex items-center gap-2"
      data-ocid={`sponsor-row-${index}`}
    >
      <input
        type="text"
        value={item.name}
        onChange={(e) => onUpdate("name", e.target.value)}
        placeholder="Name"
        className="flex-1 px-3 py-2 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 transition-smooth text-sm"
      />
      <input
        type="number"
        value={item.revenue}
        onChange={(e) => onUpdate("revenue", e.target.value)}
        placeholder="$Revenue"
        className="w-24 px-3 py-2 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 transition-smooth text-sm"
      />
      <button
        type="button"
        onClick={onRemove}
        className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
        aria-label="Remove"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

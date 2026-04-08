import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { Camera, Lock, Play, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

// ─── Utoob Icon ───────────────────────────────────────────────────────────────
function UtoobIcon() {
  return (
    <div className="flex items-center justify-center gap-3">
      {/* YouTube-style red play button */}
      <div className="w-16 h-11 bg-red-600 rounded-xl flex items-center justify-center shadow-lg">
        <Play className="w-6 h-6 text-white fill-white ml-1" />
      </div>
      <span className="text-3xl font-bold font-display text-foreground tracking-tight">
        Utoob
      </span>
    </div>
  );
}

// ─── Instafame Icon ───────────────────────────────────────────────────────────
function InstafameIcon() {
  return (
    <div className="flex items-center justify-center gap-3">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shadow-lg">
        <Camera className="w-7 h-7 text-white" />
      </div>
      <span className="text-3xl font-bold font-display text-foreground tracking-tight">
        Instafame
      </span>
    </div>
  );
}

// ─── Hub page ─────────────────────────────────────────────────────────────────
export function HubPage() {
  return (
    <Layout>
      <div
        className="min-h-full bg-background px-4 py-6 max-w-xl mx-auto w-full space-y-6"
        data-ocid="hub-page"
      >
        {/* Title bar */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <h1
            className="text-3xl font-bold font-display text-accent tracking-tight"
            data-ocid="hub-title"
          >
            Social Media
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Choose your platform and build your fame
          </p>
        </motion.div>

        {/* Main platform tiles — 2-col grid */}
        <div className="grid grid-cols-2 gap-4" data-ocid="platform-tiles-grid">
          {/* Utoob — active */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.35 }}
          >
            <Link
              to="/utoob"
              className="block h-full"
              data-ocid="platform-tile-utoob"
            >
              <div className="game-panel border-accent/50 glow-accent hover:scale-[1.04] hover:border-accent cursor-pointer p-5 flex flex-col items-center gap-4 min-h-[190px] justify-center transition-smooth ring-pulse">
                <UtoobIcon />
                <Badge className="bg-accent/20 text-accent border border-accent/40 font-semibold text-xs uppercase tracking-wider">
                  Play Now
                </Badge>
              </div>
            </Link>
          </motion.div>

          {/* Instafame — coming soon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.35 }}
          >
            <div
              className="relative game-panel border-border p-5 flex flex-col items-center gap-4 min-h-[190px] justify-center cursor-not-allowed opacity-70"
              data-ocid="platform-tile-instafame"
            >
              {/* Coming soon overlay */}
              <div className="absolute inset-0 rounded-xl bg-background/30 backdrop-blur-[2px] flex items-center justify-center z-10">
                <div className="flex items-center gap-1.5 bg-muted/90 border border-border rounded-full px-3 py-1.5">
                  <Lock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs font-semibold text-muted-foreground tracking-wide">
                    Coming Soon
                  </span>
                </div>
              </div>
              <InstafameIcon />
              <span className="text-xs text-muted-foreground">
                Share your life in photos
              </span>
            </div>
          </motion.div>
        </div>

        {/* Coming Soon section */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.35 }}
          data-ocid="coming-soon-section"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground px-2">
              Coming Soon
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* New and Reworked Utoob tile */}
          <div
            className="game-panel p-4 flex items-center gap-4 opacity-55 cursor-not-allowed"
            data-ocid="coming-soon-tile-utoob-rework"
          >
            <div className="w-11 h-11 rounded-full bg-red-900/30 border border-border flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5 text-red-400/50" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-muted-foreground truncate">
                New and Reworked Utoob
              </p>
              <p className="text-xs text-muted-foreground/60 truncate">
                Completely reimagined video platform experience
              </p>
            </div>
            <Badge
              variant="secondary"
              className="text-xs shrink-0 text-muted-foreground/60 bg-muted/30 border-border"
            >
              Soon
            </Badge>
          </div>
        </motion.section>

        <p className="text-center text-xs text-muted-foreground pb-2">
          More platforms unlock as you level up ✨
        </p>
      </div>
    </Layout>
  );
}

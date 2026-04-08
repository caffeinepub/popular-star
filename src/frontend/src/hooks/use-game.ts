import { createActor } from "@/backend";
import type {
  DailyTask,
  Investment,
  PlayerProfile,
  TopChannel,
  UtoobChannel,
} from "@/types/game";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

// ─── Fallback seed data (used while backend is empty) ───────────────────────

const SEED_PROFILE: PlayerProfile = {
  id: "player-1",
  name: "StarPlayer",
  level: 5,
  xp: 2600,
  xpToNextLevel: 3000,
  money: 16_100_000_000,
  gems: 26,
  rank: "Rising Star",
};

const SEED_CHANNEL: UtoobChannel = {
  id: "channel-1",
  name: "Gaming Pro",
  avatar: "🎮",
  category: "Gaming",
  rank: 7,
  uploadSlotsAvailable: 3,
  accumulatedRevenue: 0,
  subscribers: 25_400,
  totalLikes: 102_000,
  totalDislikes: 4_000,
  sponsorships: 12,
  totalComments: 1_100,
  videos: [
    {
      id: "v1",
      title: "Epic Gaming Session #42",
      thumbnail: "",
      views: 45_000,
      likes: 8_200,
      dislikes: 310,
      comments: 1_100,
      uploadedAt: BigInt(Date.now()) * BigInt(1_000_000),
    },
    {
      id: "v2",
      title: "Top 10 Gaming Moments of 2025",
      thumbnail: "",
      views: 120_000,
      likes: 109_000,
      dislikes: 850,
      comments: 3_200,
      uploadedAt: BigInt(Date.now() - 86_400_000) * BigInt(1_000_000),
    },
  ],
};

const SEED_TASKS: DailyTask[] = [
  {
    id: "t1",
    description: "Post 2 Utoob videos",
    progress: 50,
    completed: false,
    reward: 500,
  },
  {
    id: "t2",
    description: "Gain 100 new subscribers",
    progress: 30,
    completed: false,
    reward: 1_000,
  },
  {
    id: "t3",
    description: "Complete 1 sponsorship deal",
    progress: 0,
    completed: false,
    reward: 2_500,
  },
];

const SEED_INVESTMENTS: Investment[] = [
  {
    id: "i1",
    name: "Proper Upgrade",
    description: "Boost video quality 2×",
    cost: 350,
    costGems: 10,
    owned: false,
  },
  {
    id: "i2",
    name: "Upgrade Options",
    description: "Unlock more content types",
    cost: 0,
    costGems: 0,
    owned: false,
  },
];

const SEED_TOP_CHANNELS: TopChannel[] = [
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
  { rank: 3, channelName: "TechWave", subscribers: 980_000, platform: "utoob" },
];

// ─── React Query hooks ───────────────────────────────────────────────────────

export function usePlayerProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PlayerProfile>({
    queryKey: ["playerProfile"],
    queryFn: async () => {
      if (!actor) return SEED_PROFILE;
      return SEED_PROFILE;
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useUtoobChannel() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UtoobChannel>({
    queryKey: ["utoobChannel"],
    queryFn: async () => {
      if (!actor) return SEED_CHANNEL;
      return SEED_CHANNEL;
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useDailyTasks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DailyTask[]>({
    queryKey: ["dailyTasks"],
    queryFn: async () => {
      if (!actor) return SEED_TASKS;
      return SEED_TASKS;
    },
    enabled: !isFetching,
    staleTime: 60_000,
  });
}

export function useInvestments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Investment[]>({
    queryKey: ["investments"],
    queryFn: async () => {
      if (!actor) return SEED_INVESTMENTS;
      return SEED_INVESTMENTS;
    },
    enabled: !isFetching,
    staleTime: 60_000,
  });
}

export function useTopChannels() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TopChannel[]>({
    queryKey: ["topChannels"],
    queryFn: async () => {
      if (!actor) return SEED_TOP_CHANNELS;
      return SEED_TOP_CHANNELS;
    },
    enabled: !isFetching,
    staleTime: 60_000,
  });
}

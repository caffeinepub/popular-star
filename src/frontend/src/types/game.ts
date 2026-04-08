// Shared game types matching the Motoko backend interfaces

export interface PlayerProfile {
  id: string;
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  money: number; // in-game currency (dollars)
  gems: number; // premium currency
  rank: string; // e.g. "Rising Star", "Content Creator", "Influencer"
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  views: number;
  likes: number;
  dislikes: number;
  comments: number;
  uploadedAt: bigint; // nanoseconds
}

export interface UtoobChannel {
  id: string;
  name: string;
  avatar: string; // URL or emoji placeholder
  category: string;
  dateRegistered?: bigint;
  uploadSlotsAvailable?: number;
  accumulatedRevenue?: number;
  rank?: number;
  subscribers: number;
  totalLikes: number;
  totalDislikes: number;
  sponsorships: number;
  totalComments: number;
  videos: Video[];
}

export interface TopChannel {
  rank: number;
  channelName: string;
  subscribers: number;
  platform: "utoob" | "instafame" | "tweetly";
}

export interface DailyTask {
  id: string;
  description: string;
  progress: number; // 0-100
  completed: boolean;
  reward: number;
}

export interface Investment {
  id: string;
  name: string;
  description: string;
  cost: number;
  costGems: number;
  owned: boolean;
}

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Video {
    id: bigint;
    title: string;
    contentType: string;
    clickbait: boolean;
    views: bigint;
    sponsorshipRevenue: bigint;
    trending: boolean;
    uploadTimestamp: bigint;
    likes: bigint;
    comments: bigint;
    dislikes: bigint;
    productionTimeHours: bigint;
}
export interface UtoobChannel {
    dateRegistered: bigint;
    uploadSlotsAvailable: bigint;
    name: string;
    rank: bigint;
    accumulatedRevenue: bigint;
    category: string;
    subscriberCount: bigint;
    videos: Array<Video>;
}
export interface TopChannel {
    name: string;
    rank: bigint;
    category: string;
    subscriberCount: bigint;
}
export interface PlayerProfile {
    money: bigint;
    gems: bigint;
    totalEarnings: bigint;
}
export interface backendInterface {
    changeCategory(newCategory: string): Promise<UtoobChannel>;
    collectYearlyEarnings(): Promise<UtoobChannel>;
    createUtoobChannel(name: string, category: string): Promise<UtoobChannel>;
    deleteUtoobChannel(): Promise<void>;
    doGiveaway(amount: bigint): Promise<UtoobChannel>;
    getPlayerProfile(): Promise<PlayerProfile>;
    getShoutout(): Promise<UtoobChannel>;
    getTopChannels(): Promise<Array<TopChannel>>;
    getUtoobChannel(): Promise<UtoobChannel | null>;
    participateConvention(): Promise<UtoobChannel>;
    promoteChannel(): Promise<UtoobChannel>;
    uploadVideo(title: string, contentType: string, clickbait: boolean, productionHours: bigint): Promise<UtoobChannel>;
}

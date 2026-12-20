import { existsSync, readFileSync, writeFileSync } from "node:fs";

import type {
  TwitchBadgeAvailabilityType,
  TwitchBadgesResponseType,
  TwitchBadgesSnapshotType,
  TwitchDropsResponseType,
  TwitchDropsSnapshotType,
  TwitchRewardsResponseType,
  TwitchRewardsSnapshotType,
} from "./types";

const API_URL = "https://api.twitch-alerts.com";
const REQUEST_TIMEOUT_MS = 30_000;

const fetchAnswer = async <T>(path: string): Promise<T> => {
  const url = `${API_URL}${path}`;
  // Optional: a key from twitch-alerts.com/api/keys lifts the anonymous
  // limit of 1 request every 15 minutes per route.
  const apiKey = process.env.TWITCH_ALERTS_API_KEY;
  const response = await fetch(url, {
    headers: apiKey
      ? {
          "X-API-Key": apiKey,
        }
      : {},
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`GET ${url} answered ${response.status} ${await response.text()}`);
  }

  return (await response.json()) as T;
};

export const fetchDrops = (): Promise<TwitchDropsResponseType> =>
  fetchAnswer<TwitchDropsResponseType>("/drops/campaigns");

export const fetchRewards = (): Promise<TwitchRewardsResponseType> =>
  fetchAnswer<TwitchRewardsResponseType>("/rewards/campaigns");

export const fetchBadges = (): Promise<TwitchBadgesResponseType> =>
  fetchAnswer<TwitchBadgesResponseType>("/badges");

// `rateLimit` is the runner's own allowance, and live channels and a badge's
// rarity move on their own: kept, they would make the workflow commit every
// run even when nothing changed.

const withoutLiveChannels = <T extends { liveChannels?: unknown; liveChannelsReadAt?: unknown }>({
  liveChannels: _liveChannels,
  liveChannelsReadAt: _liveChannelsReadAt,
  ...rest
}: T) => rest;

const withoutRarity = ({ rarity: _rarity, ...availability }: TwitchBadgeAvailabilityType) =>
  availability;

export const toDropsSnapshot = ({
  campaigns,
  refreshedAt,
}: TwitchDropsResponseType): TwitchDropsSnapshotType => ({
  campaigns: campaigns.map(withoutLiveChannels),
  refreshedAt,
});

export const toRewardsSnapshot = ({
  campaigns,
  refreshedAt,
}: TwitchRewardsResponseType): TwitchRewardsSnapshotType => ({
  campaigns: campaigns.map(withoutLiveChannels),
  refreshedAt,
});

export const toBadgesSnapshot = ({
  badges,
  upcoming,
  refreshedAt,
}: TwitchBadgesResponseType): TwitchBadgesSnapshotType => ({
  badges: badges.map((badge) => ({
    ...badge,
    requirement: badge.requirement && withoutLiveChannels(badge.requirement),
    availability: badge.availability && withoutRarity(badge.availability),
  })),
  upcoming: upcoming.map((badge) => ({
    ...badge,
    availability: withoutRarity(badge.availability),
  })),
  refreshedAt,
});

type Snapshot = {
  refreshedAt: string | null;
};

const withoutRefreshedAt = ({ refreshedAt: _refreshedAt, ...rest }: Snapshot) =>
  JSON.stringify(rest);

const readSnapshot = (file: string): Snapshot | null => {
  if (!existsSync(file)) {
    return null;
  }

  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return null;
  }
};

/**
 * Writes the snapshot to `file` unless only `refreshedAt` changed: a file
 * rewritten for it alone would make the workflow commit every run.
 * Returns whether the file was written.
 */
export const writeSnapshot = (file: string, snapshot: Snapshot): boolean => {
  const previous = readSnapshot(file);

  if (previous && withoutRefreshedAt(previous) === withoutRefreshedAt(snapshot)) {
    return false;
  }

  writeFileSync(file, `${JSON.stringify(snapshot, null, 2)}\n`);

  return true;
};

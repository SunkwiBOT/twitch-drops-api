// The contract of https://api.ttv-alerts.com, from its OpenAPI reference: https://api.ttv-alerts.com/openapi.json

/** One item of `campaigns`: a Twitch Drops campaign. */
export type TwitchDropCampaignType = {
  /** Account-linking page of the publisher. */
  accountLinkUrl: string;
  /** The channels that give the Drops. */
  channels: {
    /** The channels that give the Drops when `isRestricted`; empty otherwise. */
    allowed: {
      /** Display name of the channel; `null` when Twitch gives none. */
      displayName: string | null;
      /** Twitch id of the channel. */
      id: string;
      /** Twitch login of the channel. */
      login: string;
    }[];
    /** `true`: only `allowed` give the Drops; `false`: any channel streaming the category. */
    isRestricted: boolean;
  };
  /** Description given by the publisher. */
  description: string;
  /** Details page of the publisher. */
  detailsUrl: string;
  /** The Drops earned by watching. */
  drops: TwitchDropType[];
  /** End of the campaign. */
  endAt: string;
  /** When this API first saw the campaign. A campaign back less than a day after leaving the list keeps its date. `null` for the campaigns it was already serving when it started recording it. */
  firstSeenAt: string | null;
  /** Category of the campaign. */
  game: TwitchCategoryType;
  /** Twitch id of the campaign. */
  id: string;
  /** Campaign artwork. */
  imageUrl: string;
  /** Name given by the publisher. */
  name: string;
  /** Publisher running the campaign. */
  owner: TwitchPublisherType;
  /** Start of the campaign. */
  startAt: string;
  /** Read from the dates at the time of the request: `UPCOMING` before `startAt`, then `ACTIVE`. Keep the `ACTIVE` ones for what can be earned now. */
  status: "UPCOMING" | "ACTIVE" | "EXPIRED" | "UNKNOWN";
  /** The campaign's page on ttv-alerts.com. */
  webUrl: string;
  /** Live channels streaming the campaign's category, read once a minute for everyone. */
  liveChannels: TwitchLiveChannelType[];
  /** When `liveChannels` was last read. With a date, an empty `liveChannels` means that no live channel counts now; `null` means that it was not read yet, so an empty one says nothing. */
  liveChannelsReadAt: string | null;
  /** When this `version` was first served. For an item already served before this field existed: its first recorded change. */
  changedAt?: string;
  /** Starts at 1 and goes up by one only when the content of this item really changes: a scan that reads the same data again never changes it, and its live channels, `webUrl`, `firstSeenAt` and the status read from its dates never count. */
  version?: number;
};

/** A Drop earned by watching, subscribing or an in-stream event, in `drops`. */
export type TwitchDropType = {
  /** End of the period during which the Drop can be earned. */
  endAt: string;
  /** `true` when the Drop is earned by an in-stream event (a Piñata broken by its top contributor, say) rather than by watching or subscribing; `requiredMinutes` and `requiredSubs` are then `0`. `false` otherwise. */
  eventTriggered: boolean;
  /** Twitch id of the Drop. */
  id: string;
  /** Name of the Drop. */
  name: string;
  /** How often the Drop is earned again; `requiredMinutes` is then the watch time of one period. `null` for a Drop earned once. */
  repeat: TwitchRepeatType | null;
  /** Minutes of watching needed. */
  requiredMinutes: number;
  /** Subscriptions needed. */
  requiredSubs: number;
  /** The Drops of this campaign to earn first, by `id`; empty when none. */
  requiresDropIds: string[];
  /** What the Drop gives. */
  rewards: TwitchDropRewardType[];
  /** Start of the period during which the Drop can be earned. */
  startAt: string;
};

/** How often a reward is earned again: `times` times, one period every `everyHours` hours. The watch time asked is then one period's. */
export type TwitchRepeatType = {
  /** Hours between two periods (`24`: once a day); `null` when Twitch does not say. */
  everyHours: number | null;
  /** How many times it is earned. */
  times: number;
};

/** A reward of a Drop, in `rewards`. */
export type TwitchDropRewardType = {
  /** How many times the reward can be claimed. */
  claimLimit: number;
  /** Twitch's own type of the reward, as is (`DIRECT_ENTITLEMENT`, `BADGE`, `EMOTE`…). Its values are Twitch's and can change without notice: rely on `kind`, and read this one to know what Twitch calls a reward whose `kind` is `UNKNOWN`. A change of it alone is never a new `version`. `null` when Twitch gives none, and in the versions of the history recorded before this field. */
  distributionType: string | null;
  /** The game the reward is for. */
  game: {
    /** Twitch id of the category. */
    id: string;
    /** Name of the category. */
    name: string;
  };
  /** Twitch id of the reward. */
  id: string;
  /** Picture of the reward. */
  imageUrl: string;
  /** Whether the reward can be claimed on iOS. */
  isIosAvailable: boolean;
  /** What the reward is: an in-game item, a chat badge or an emote (`EMOTE`). The value to rely on; `UNKNOWN` when Twitch does not say, or for a type this API does not know yet: `distributionType` then tells what Twitch calls it. */
  kind: "BADGE" | "EMOTE" | "IN_GAME_ITEM" | "UNKNOWN";
  /** Name of the reward. */
  name: string;
  /** Publisher of the reward. */
  owner: TwitchPublisherType;
};

/** A publisher on Twitch. */
export type TwitchPublisherType = {
  /** Twitch id of the publisher. */
  id: string;
  /** Name of the publisher. */
  name: string;
};

/** A Twitch category. */
export type TwitchCategoryType = {
  /** Box art of the category, 120×160. */
  boxArtUrl: string;
  /** Twitch id of the category. */
  id: string;
  /** Name of the category. */
  name: string;
  /** Twitch slug of the category. */
  slug: string;
};

/** One live channel of a campaign. Sort by `viewers` if you need the most watched first. */
export type TwitchLiveChannelType = {
  /** Display name of the channel. */
  displayName: string;
  /** Whether Drops are enabled on the stream. */
  dropsEnabled: boolean;
  /** Twitch id of the category it is streaming. */
  gameId: string;
  /** Name of the category it is streaming. */
  gameName: string;
  /** Twitch id of the channel. */
  id: string;
  /** Twitch login of the channel. */
  login: string;
  /** Avatar of the channel, or `null`. */
  profileImageUrl: string | null;
  /** Twitch id of the live stream, or `null`. */
  streamId: string | null;
  /** Current viewer count. */
  viewers: number;
};

/** Your limit on this route after this call, as the `RateLimit-*` headers tell it. */
export type RateLimitType = {
  /** Requests allowed per window on this route. */
  limit: number;
  /** Requests still allowed in the current window. */
  remaining: number;
  /** When the whole limit is back. */
  resetAt: string;
};

/** One item of `campaigns`: a reward campaign. */
export type TwitchRewardCampaignType = {
  /** Help page of the campaign. */
  aboutUrl: string;
  /** Brand of the campaign. */
  brand: string;
  /** End of the campaign. */
  endAt: string;
  /** External page of the campaign. */
  externalUrl: string;
  /** When this API first saw the campaign. A campaign back less than a day after leaving the list keeps its date. `null` for the campaigns it was already serving when it started recording it. */
  firstSeenAt: string | null;
  /** Category of the campaign; `null` for a sitewide one. */
  game: TwitchCategoryType | null;
  /** Rewards earned one group at a time, each with its own goal: a reward a day is a group a day. Empty when Twitch sends none. */
  groups: TwitchRewardGroupType[];
  /** Twitch id of the campaign. */
  id: string;
  /** Campaign artwork. */
  imageUrl: string;
  /** Instructions shown by Twitch. */
  instructions: string;
  /** Whether every channel counts, not only those of a category. */
  isSitewide: boolean;
  /** Name of the campaign. */
  name: string;
  /** Value Twitch adds to the redemption links. */
  redemptionUrlParam: string;
  requirement: TwitchRewardRequirementType;
  /** The rewards of the campaign, those of its groups included, each once. */
  rewards: TwitchRewardType[];
  /** Start of the campaign. */
  startAt: string;
  /** Read from the dates at the time of the request: `UPCOMING` before `startAt`, `ACTIVE` until `endAt`, then `EXPIRED`; `UNKNOWN` when neither the dates nor Twitch tell. */
  status: "UPCOMING" | "ACTIVE" | "EXPIRED" | "UNKNOWN";
  /** Summary shown by Twitch. */
  summary: string;
  /** The campaign's page on ttv-alerts.com. */
  webUrl: string;
  /** Live channels that count for the campaign, read once a minute for everyone: for a sitewide one, up to 100 streaming each of its categories; for one of a single category, up to 30 on which Twitch offers it, among the channels its text names and the most watched of the category. */
  liveChannels: TwitchLiveChannelType[];
  /** When `liveChannels` was last read. With a date, an empty `liveChannels` means that none of the channels asked offers the campaign now; `null` means that it was not read yet, so an empty one says nothing. */
  liveChannelsReadAt: string | null;
  /** When this `version` was first served. For an item already served before this field existed: its first recorded change. */
  changedAt?: string;
  /** Starts at 1 and goes up by one only when the content of this item really changes: a scan that reads the same data again never changes it, and its live channels, `webUrl`, `firstSeenAt` and the status read from its dates never count. */
  version?: number;
};

/** A group of rewards of a reward campaign, earned together. */
export type TwitchRewardGroupType = {
  /** The categories whose live channels count, any of them; empty when Twitch names none. */
  categories: TwitchCategoryType[];
  /** Twitch id of the group. */
  id: string;
  /** How often the group is earned again: `requirement.requiredMinutes` is then the watch time of one period. `null` for a group earned once. */
  repeat: TwitchRepeatType | null;
  requirement: TwitchRewardRequirementType;
  /** Its rewards, by `id` in the campaign's `rewards`. */
  rewardIds: string[];
};

/** What a reward campaign or one of its groups asks. */
export type TwitchRewardRequirementType = {
  /** Event goal Twitch adds; `null` when none. */
  requiredEvents: number | null;
  /** Minutes of watching needed. */
  requiredMinutes: number;
  /** Subscriptions needed. */
  requiredSubs: number;
  /** Turbo subscriptions needed; `null` when Twitch does not say. */
  requiredTurboSubs: number | null;
};

/** A reward of a reward campaign, in `rewards`. */
export type TwitchRewardType = {
  /** Banner of the reward. */
  bannerUrl: string;
  /** Last moment the reward can be earned. */
  earnableUntil: string;
  /** Twitch id of the reward. */
  id: string;
  /** Name of the reward. */
  name: string;
  /** How to redeem the reward. */
  redemptionInstructions: string;
  /** Where to redeem the reward. */
  redemptionUrl: string;
  /** Thumbnail of the reward. */
  thumbnailUrl: string;
};

/** One item of `badges`: one version of a global chat badge, as Twitch lists it now. */
export type TwitchBadgeType = {
  /** The badge set (`sub-gifter`): with `versionId`, it names one badge. */
  setId: string;
  /** The version in the set (`5`). */
  versionId: string;
  /** Its name, in English. */
  title: string;
  /** Twitch's description, in English. */
  description: string;
  /** Its picture at 18 pixels. */
  imageUrl1x: string;
  /** Its picture at 36 pixels. */
  imageUrl2x: string;
  /** Its picture at 72 pixels. */
  imageUrl4x: string;
  /** What Twitch does when the badge is clicked; `null` when Twitch gives none. */
  clickAction: string | null;
  /** The link Twitch opens when the badge is clicked; `null` when Twitch gives none. */
  clickUrl: string | null;
  /** When this API first saw the badge. A badge back more than 7 days after Twitch removed it gets a new date; back sooner, it keeps the one it had. `null` for the badges already there at its first read. */
  firstSeenAt: string | null;
  /** How to get it; `null` when this API does not know. */
  requirement: TwitchBadgeRequirementType | null;
  /** When and how it can be earned, from its Twitch campaign first: its cost, window, event, objectives, removal and rarity; `null` when this API knows nothing of it. A change of `availability` is a new `version`, except one of its `rarity` alone. */
  availability: TwitchBadgeAvailabilityType | null;
  /** The badge's own page on ttv-alerts.com. */
  webUrl?: string;
  /** When this `version` was first served. For an item already served before this field existed: its first recorded change. */
  changedAt?: string;
  /** Starts at 1 and goes up by one only when the content of this item really changes: a scan that reads the same data again never changes it, and its live channels, `webUrl`, `firstSeenAt` and the status read from its dates never count. */
  version?: number;
};

/** How to get a badge: from the Drops campaign that gives it (`DROPS`), or from Twitch's own description of a subscription or watch badge (`TWITCH_DESCRIPTION`). */
export type TwitchBadgeRequirementType = {
  /** `DROPS`: the Drops campaign that gives the badge; `TWITCH_DESCRIPTION`: Twitch's own description of a subscription or watch badge. */
  source: "DROPS" | "TWITCH_DESCRIPTION";
  /** `true` exactly when watching is enough: a `DROPS` campaign that asks watch time (`requiredMinutes` above 0) and no subscription (`requiredSubs` 0). The one filter a Drops miner needs. */
  watchTimeOnly: boolean;
  /** Minutes of watching it asks. */
  requiredMinutes: number;
  /** Subscriptions or gifts it asks. */
  requiredSubs: number;
  /** Twitch id of the category, `null` when unknown. */
  gameId: string | null;
  /** Name of the category. */
  gameName: string;
  /** The first 30 channels that give it (logins). */
  channels: string[];
  /** How many channels give it; `0`: any channel streaming the category. */
  channelCount: number;
  /** When the campaign starts; `null` for `TWITCH_DESCRIPTION`. */
  startAt: string | null;
  /** When the campaign ends; `null` for `TWITCH_DESCRIPTION`. An ended campaign stays. */
  endAt: string | null;
  /** Twitch id of the Drops campaign; `null` for `TWITCH_DESCRIPTION`. */
  campaignId: string | null;
  /** Name of the Drops campaign; `null` for `TWITCH_DESCRIPTION`. */
  campaignName: string | null;
  /** Picture of the Drops campaign; `null` when Twitch gives it none of its own, for a campaign that had already ended when this field was added, and for `TWITCH_DESCRIPTION`. */
  campaignImageUrl?: string | null;
  /** `DROPS` only: the watch time is needed again each period, `requiredMinutes` being one period's (20 min a day on 3 days: `times` `3`, `everyHours` `24`); `null` otherwise. */
  repeat?: TwitchRepeatType | null;
  /** `DROPS` only: the categories whose live channels count, any of them (50 at most); `gameId` and `gameName` are the first one. Empty otherwise. */
  categories?: {
    /** Box art of the category, 120×160, as Twitch gives it; absent when the scan has not read it. */
    boxArtUrl?: string;
    /** Twitch id of the category. */
    id: string;
    /** Name of the category. */
    name: string;
  }[];
  /** `DROPS` only: the badge is one reward of an event collection, the campaign. `null` otherwise. */
  collection?: {
    /** The badge comes out of a chest of that many rewards, one per chest, never a chosen one; `null`: given as such. */
    chestSize: number | null;
    /** Given for completing the whole collection, subscriptions included. */
    completeAll: boolean;
  } | null;
  /** `DROPS` only: the badge to equip in the chat before watching, by its `setId` and `versionId` in this list: a Pokémon evolution asks for its previous stage (Pikachu: Pichu). `null` otherwise, or when unknown. */
  evolvesFrom?: {
    /** The badge set. */
    setId: string;
    /** The version in the set. */
    versionId: string;
  } | null;
  /** Live channels of `campaignId`'s category, read once a minute for everyone; empty for a requirement with no linked campaign. */
  liveChannels?: TwitchLiveChannelType[];
  /** When `liveChannels` was last read; `null` before the campaign's first successful read, or for a requirement with no linked campaign. */
  liveChannelsReadAt?: string | null;
};

/** When and how a badge can be earned, from its Twitch campaign first: whether it can be earned now (`status`), its cost, window, event, objectives, badge to own first, daily watch, removal and rarity. */
export type TwitchBadgeAvailabilityType = {
  /** Whether it can be earned, as of the list's `refreshedAt`: `ACTIVE` (now), `UPCOMING` (later), `EXPIRED` (no longer), `PERMANENT` (always, no window: a role, a subscription badge), `REMOVED` (Twitch removed it). Read from `startAt` and `endAt` when they are known. `null` when unknown. */
  status: "PERMANENT" | "UPCOMING" | "ACTIVE" | "EXPIRED" | "REMOVED" | null;
  /** `PAID` when getting it costs money (a subscription, a donation, a ticket), else `FREE` (a campaign earned by watching). */
  cost: "FREE" | "PAID";
  /** When it can first be earned (its campaign's start); `null` when unknown. */
  startAt: string | null;
  /** Last moment it can be earned (its campaign's end); past it, the badge is over. `null` when unknown or without an end: `status` tells whether it can be earned. */
  endAt: string | null;
  /** The event it belongs to; `null` for none. */
  event: {
    /** The event's name (`Together For Good 2026`), else its Twitch campaign's. */
    title: string;
  } | null;
  /** The badge to own before this one counts, by its `setId` and `versionId`: its Twitch evolution's previous stage, else the one `objectives` names (« Already own the Silver Recap badge ») when that name is exactly one badge of this list. Owning it is enough, nothing to equip. `null` when none is known. */
  evolvesFrom: {
    /** The badge set. */
    setId: string;
    /** The version in the set. */
    versionId: string;
  } | null;
  /** What to do to earn it, in English (`Watch an eligible stream for 45 minutes`, `Donate $5 or more through Twitch Charity`); written from its Twitch campaign when it has one. Empty when unknown. */
  objectives: string[];
  /** The day Twitch removed it from its badges (midnight UTC); `null` while it is not removed. */
  removedAt: string | null;
  /** How rare it is; `null` when its wearers are not counted (a new or upcoming badge, a removed one, a role). Never a new `version`. */
  rarity: TwitchBadgeRarityType | null;
  /** The daily watch it asks: `minutes` a day on `days` separate days, its Twitch campaign's (`objectives` say « Watch an eligible stream for 20 minutes across 2 days »). `null` when it asks none, or none is known. */
  watch: TwitchBadgeDailyWatchType | null;
};

/** How rare a badge is: its tier, its rank by wearers and how many accounts wear it. Moves on its own: never a new `version`. */
export type TwitchBadgeRarityType = {
  /** From the most worn to the least: `COMMON`, `UNCOMMON`, `RARE`, `VERY_RARE`, `EXTREMELY_RARE`. */
  tier: "COMMON" | "UNCOMMON" | "RARE" | "VERY_RARE" | "EXTREMELY_RARE";
  /** Its rank among the badges whose wearers are counted, `1` being the one the fewest accounts wear. */
  rank: number;
  /** Its rank as a percentage of those badges: near `0`, among the rarest; `100`, the most worn. */
  percentile: number;
  /** How many accounts wear it, at the data's last count. */
  activeWearers: number;
};

/** Some minutes of watching a day, on several separate days. */
export type TwitchBadgeDailyWatchType = {
  /** Minutes of watching a day. */
  minutes: number;
  /** How many separate days. */
  days: number;
};

/** One item of `upcoming`: a badge announced before Twitch lists it, a Twitch campaign not started yet giving it. */
export type TwitchUpcomingBadgeType = {
  /** The badge set it will have (`festive-gift`). */
  setId: string;
  /** Its announced name, in English. */
  title: string;
  /** Its announced description, in English; empty when unknown. */
  description: string;
  /** Its picture at 18 pixels on Twitch's servers; `null` while Twitch has none. */
  imageUrl1x: string | null;
  /** Its picture at 36 pixels on Twitch's servers; `null` while Twitch has none. */
  imageUrl2x: string | null;
  /** Its picture at 72 pixels on Twitch's servers; `null` while Twitch has none. */
  imageUrl4x: string | null;
  availability: TwitchBadgeAvailabilityType;
};

/** Answer of `GET https://api.ttv-alerts.com/drops/campaigns`: every Twitch Drops campaign, started or upcoming, one item per campaign in `campaigns`, its category in `game`. */
export type TwitchDropsResponseType = {
  /** The Drops campaigns, started or upcoming, in the order of the last scan. An empty array is a valid answer. */
  campaigns: TwitchDropCampaignType[];
  /** Time of the last successful Twitch scan, `null` before the first one. */
  refreshedAt: string | null;
  rateLimit: RateLimitType;
};

/** Answer of `GET https://api.ttv-alerts.com/rewards/campaigns`: every Twitch reward campaign, started or upcoming (sitewide events, chat badges, partner rewards), in `campaigns`. */
export type TwitchRewardsResponseType = {
  /** The reward campaigns, started or upcoming, in the order of the last scan. An empty array is a valid answer. */
  campaigns: TwitchRewardCampaignType[];
  /** Time of the last successful Twitch scan, `null` before the first one. */
  refreshedAt: string | null;
  rateLimit: RateLimitType;
};

/** Answer of `GET https://api.ttv-alerts.com/badges`: Twitch's global chat badges, one item per version in `badges`, with how to get them when known. For Drops miners: keep the badges whose `requirement.watchTimeOnly` is `true`, and check `startAt` and `endAt`: an ended campaign stays in the list. For any badge, `availability` gives its window (`startAt`, `endAt`; both `null`: no time window), what it costs, its event and objectives, its removal day (`removedAt`) and its rarity (`rarity`: tier, rank and wearers, never a new `version`), from availability data refreshed every 3 hours; `null` when this API knows nothing of it. `upcoming` lists the badges that data announces before Twitch lists them, with their pictures on Twitch's servers only (`null` while Twitch has none); once Twitch lists one, it moves to `badges`. */
export type TwitchBadgesResponseType = {
  /** The global badges, one item per version. An empty array is a valid answer. */
  badges: TwitchBadgeType[];
  /** The badges announced before Twitch lists them (the rewards of the Twitch campaigns not started yet, about a day ahead, and those the availability data announces), one item per set, by `setId`; a set Twitch lists is in `badges` instead. Usually empty. */
  upcoming: TwitchUpcomingBadgeType[];
  /** Time of the last successful read of Twitch's badges (every 5 minutes), `null` before the first one. */
  refreshedAt: string | null;
  rateLimit: RateLimitType;
};

type LiveChannelKeys = "liveChannels" | "liveChannelsReadAt";

/** A badge's `availability` in `badges.json`: without `rarity`, which moves on its own. */
export type TwitchBadgeAvailabilitySnapshotType = Omit<TwitchBadgeAvailabilityType, "rarity">;

/** `drops.json`: the answer of `/drops/campaigns` without `rateLimit` and each campaign's live channels. */
export type TwitchDropsSnapshotType = Omit<TwitchDropsResponseType, "campaigns" | "rateLimit"> & {
  campaigns: Omit<TwitchDropCampaignType, LiveChannelKeys>[];
};

/** `rewards.json`: the answer of `/rewards/campaigns` without `rateLimit` and each campaign's live channels. */
export type TwitchRewardsSnapshotType = Omit<TwitchRewardsResponseType, "campaigns" | "rateLimit"> & {
  campaigns: Omit<TwitchRewardCampaignType, LiveChannelKeys>[];
};

/** `badges.json`: the answer of `/badges` without `rateLimit`, each requirement's live channels and each availability's `rarity`. */
export type TwitchBadgesSnapshotType = Omit<TwitchBadgesResponseType, "badges" | "upcoming" | "rateLimit"> & {
  badges: (Omit<TwitchBadgeType, "requirement" | "availability"> & {
    requirement: Omit<TwitchBadgeRequirementType, LiveChannelKeys> | null;
    availability: TwitchBadgeAvailabilitySnapshotType | null;
  })[];
  upcoming: (Omit<TwitchUpcomingBadgeType, "availability"> & {
    availability: TwitchBadgeAvailabilitySnapshotType;
  })[];
};

/**
 * Stable error code: build on it, never on a message.
 * - `VALIDATION_FAILED` (400): a query parameter cannot be read (`kind` of `/drops/campaigns`; an id, `cursor` or `limit` of a history route).
 * - `NOT_AUTHENTICATED` (401): an access token was sent, and it is unknown, expired or revoked.
 * - `NOT_FOUND` (404): the route does not exist.
 * - `RATE_LIMITED` (429): too many requests on this route: wait for `Retry-After`.
 * - `INVALID_API_KEY_RATE_LIMITED` (429): too many requests, and the key sent is unknown, revoked or disabled: the call counted as anonymous.
 * - `SERVICE_UNAVAILABLE` (503): no list is loaded yet (right after a restart of the API; nothing is spent): retry after `Retry-After`.
 * - `INTERNAL_SERVER_ERROR` (500): the server failed: retry later.
 */
export type TwitchAlertsApiErrorCode =
  | "VALIDATION_FAILED"
  | "NOT_AUTHENTICATED"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "INVALID_API_KEY_RATE_LIMITED"
  | "SERVICE_UNAVAILABLE"
  | "INTERNAL_SERVER_ERROR";

/** Body of every error answer. */
export type TwitchAlertsApiErrorType = {
  code: TwitchAlertsApiErrorCode;
};

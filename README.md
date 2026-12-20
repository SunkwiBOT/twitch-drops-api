<div align="center">
  <h1>
    <a href="https://twitch-alerts.com/api"><img src=".github/assets/logo.svg" alt="Twitch Alerts logo" width="128" height="128"></a>
    <br/>
    Twitch Drops API
  </h1>
  🎁 A free public API of every <b><a href="https://www.twitch.tv/drops/campaigns">Twitch Drops</a></b> campaign, reward campaign and global chat badge, refreshed every minute
  <br/><br/>
  <a href="https://twitch-alerts.com">Website 🌐</a> &emsp; <a href="https://twitch-alerts.com/api">Documentation ✨</a> &emsp; <a href="https://twitch-alerts.com/api/keys">API keys 🔑</a> &emsp; <a href="https://discord.com/application-directory/1041679706988228639">Twitch Alerts 🔔</a> &emsp; <a href="https://github.com/SunkwiBOT/twitch-miner">Twitch Miner ⛏️</a>
</div>

<br/>

<p align="center">
  <a href="https://api.twitch-alerts.com/health"><img src="https://img.shields.io/website?url=https%3A%2F%2Fapi.twitch-alerts.com%2Fhealth&label=API&up_message=online&down_message=offline" alt="API status" /></a>
  <a href="https://github.com/SunkwiBOT/twitch-drops-api"><img src="https://komarev.com/ghpvc/?username=SunkwiBOT-twitch-drops-api&label=Repository%20Views&color=brightgreen&style=flat" alt="Repository views" /></a>
  <a href="https://github.com/SunkwiBOT/twitch-drops-api/stargazers"><img src="https://img.shields.io/github/stars/SunkwiBOT/twitch-drops-api?style=flat" alt="GitHub stars" /></a>
</p>

## About

The [Twitch Alerts](https://twitch-alerts.com) API lists every Twitch Drops
campaign, every reward campaign and every global Twitch chat badge with
detailed information, on `https://api.twitch-alerts.com`:
[`GET /drops/campaigns`](#-api-endpoints),
[`GET /rewards/campaigns`](#-api-endpoints) and
[`GET /badges`](#-api-endpoints). Each answers a JSON object with named
keys: the list, the time of the last Twitch scan and your remaining
allowance.

**Features**

- Every Twitch Drops campaign, started or upcoming, one flat list with each
  campaign's category inside; every reward campaign and every badge, each
  with its `webUrl` on twitch-alerts.com.
- Every global Twitch chat badge, with its pictures, its description, how to
  get it (Drops campaign, minutes, subscriptions, category, channels, dates,
  daily repeat, event collections) and when it can be earned.
- The channels live now for each campaign, read once a minute.
- Drops and rewards refreshed every 60 seconds, badges every 5 minutes, with
  the time of the last scan.
- No sign-up needed; an API key raises the limit
  ([Rate Limits and API Keys](#-rate-limits-and-api-keys)).
- An `ETag` on every answer: while the list has not changed, asking again
  answers a free `304 Not Modified` ([ETag and free `304`](#-etag-and-free-304)).
- The history of every campaign, Drop and badge: each version and what
  changed ([History](#-history)).
- A reference with a console to try every route:
  [twitch-alerts.com/api](https://twitch-alerts.com/api), and its
  [OpenAPI 3.1 document](https://api.twitch-alerts.com/openapi.json).

> **Legacy hosts**: the old paths keep answering, in their old shapes, for
> the clients built on them: `https://dropsalerts.com/api/twitch/drops`,
> `/rewards`, `/badges` and `/emotes` until 27 November 2027, the same paths
> on `https://drops.sunkwi.com` with no end date set, and
> `https://twitch-drops-api.sunkwi.com` until 5 May 2027. Their pages
> redirect to [twitch-alerts.com](https://twitch-alerts.com). Use
> `https://api.twitch-alerts.com` for anything new.

> **Note**: This API is used in [Twitch Alerts 🔔](https://discord.com/application-directory/1041679706988228639), a Discord bot that allows users to:
>
> - Receive notifications when a Twitch streamer goes live.
> - Get alerts about available Twitch Drops for specific games or all games.

You can invite the bot to your Discord server using the following links:

- [Discord.com](https://discord.com/application-directory/1041679706988228639)
- [Top.gg](https://top.gg/bot/1041679706988228639)

---

## ⛏️ Twitch Miner

<p align="center">
  <a href="https://github.com/SunkwiBOT/twitch-miner"><img src="https://raw.githubusercontent.com/SunkwiBOT/twitch-miner/main/ui/public/app-icon.png" alt="Twitch Miner logo" width="80" height="80"></a>
</p>

[**Twitch Miner**](https://github.com/SunkwiBOT/twitch-miner)
mines Twitch Drops, badges and channel points on several accounts, with no
browser and no Twitch tab open. Its list of Drops campaigns comes from this
API.

- **100% free** and **100% open source** (MIT).
- Drops and channel points on the same account, or only one of the two.
- Several accounts, each in its own mode.
- Every running Drops campaign, in the order you choose, claimed automatically
  if you want.
- **Spam Points**: a channel's custom reward redeemed up to 25 times in a row.
- **Badges**: mines the Twitch badges you earn by watching.
- A desktop app for Windows, macOS and Linux, or a Docker image (`amd64`,
  `arm64`) with the same dashboard, for a server or a Raspberry Pi.

<p align="center">
  <a href="https://github.com/SunkwiBOT/twitch-miner/releases/latest"><strong>Download</strong></a> &emsp; <a href="https://github.com/SunkwiBOT/twitch-miner#docker">Docker</a> &emsp; <a href="https://github.com/SunkwiBOT/twitch-miner">GitHub</a>
</p>

<p align="center">
  <a href="https://github.com/SunkwiBOT/twitch-miner"><img src="https://raw.githubusercontent.com/SunkwiBOT/twitch-miner/main/docs/media/en/presentation.avif" alt="Video overview of Twitch Miner"></a>
</p>

---

## 🌐 API Endpoints

The three routes are backed by Twitch data. Drops and rewards are refreshed
every 60 seconds, badges every 5 minutes.

| Endpoint                                                                                 | Response body                                                | Refresh interval |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ---------------- |
| [`GET /drops/campaigns`](https://api.twitch-alerts.com/drops/campaigns)                  | [`TwitchDropsResponseType`](#twitch-drops-response-type)     | 60 seconds       |
| [`GET /rewards/campaigns`](https://api.twitch-alerts.com/rewards/campaigns)              | [`TwitchRewardsResponseType`](#twitch-rewards-response-type) | 60 seconds       |
| [`GET /badges`](https://api.twitch-alerts.com/badges)                                    | [`TwitchBadgesResponseType`](#twitch-badges-response-type)   | 5 minutes        |

The API also lists Twitch's global emotes (`GET /emotes`) and the history of
each element ([History](#-history)): see the
[reference](https://twitch-alerts.com/api).

Every answer is a JSON object with named keys, never a bare array:

| Key                   | Content                                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `campaigns` (drops)   | One item per Drops campaign, started or upcoming, its category in `game` and its Drops in `drops`.                            |
| `campaigns` (rewards) | One item per reward campaign (sitewide events, chat badges, partner rewards), its rewards in `rewards` and `groups`.          |
| `badges` (badges)     | One item per version of a global Twitch chat badge, with how to get it in `requirement` and when in `availability`.           |
| `upcoming` (badges)   | The badges announced before Twitch lists them, one item per set. Usually empty.                                               |
| `refreshedAt`         | Time of the last successful Twitch scan (ISO 8601), `null` before the first one.                                              |
| `rateLimit`           | Your allowance on this route after this call: `limit`, `remaining`, and `resetAt`, when the whole allowance is back (ISO 8601). |

An empty list is a valid answer: no campaign is running.

### 🎁 `GET /drops/campaigns`

Every Drops campaign that has started and every one Twitch has announced but
not started yet. A campaign's `status` is `UPCOMING` before its `startAt`,
then `ACTIVE`, read at the time of the call: keep the `ACTIVE` ones for what
can be earned now.

Each campaign carries its category (`game`), its publisher (`owner`), the
channels that give its Drops (`channels`: `isRestricted` and the `allowed`
ones), and its `drops`: the watch time each asks (`requiredMinutes`, one
period's when it has a `repeat`), the Drops to earn first
(`requiresDropIds`) and its `rewards`, each with its `kind` (`IN_GAME_ITEM`,
`BADGE`, `EMOTE` or `UNKNOWN`).

`liveChannels` lists the channels streaming the campaign's category now,
read once a minute, and `liveChannelsReadAt` when that list was last read
(`null` before its first successful read). Each channel has `id`,
`login`, `displayName`, `gameId` and `gameName` (the category it is
streaming), `viewers`, `dropsEnabled`, `profileImageUrl` and `streamId`
(`null` when unknown).

<!-- prettier-ignore -->
```jsonc
// GET https://api.twitch-alerts.com/drops/campaigns
{
  "campaigns": [
    {
      "id": "…",
      "name": "…",
      "status": "ACTIVE",
      "startAt": "2026-12-01T17:00:00.000Z",
      "endAt": "2026-12-28T16:59:59.999Z",
      "game": {
        "id": "506246",
        "name": "Fallout 76",
        "slug": "fallout-76",
        "boxArtUrl": "https://static-cdn.jtvnw.net/ttv-boxart/506246-120x160.jpg"
      },
      "owner": { "id": "…", "name": "…" },
      "channels": { "isRestricted": false, "allowed": [] },
      "drops": [
        {
          "id": "…",
          "name": "…",
          "requiredMinutes": 60,
          "requiredSubs": 0,
          "repeat": null,
          "requiresDropIds": [],
          "rewards": [
            { "id": "…", "name": "…", "kind": "IN_GAME_ITEM", "imageUrl": "…", "claimLimit": 1, "…": "…" }
          ],
          "startAt": "2026-12-01T17:00:00.000Z",
          "endAt": "2026-12-28T16:59:59.999Z"
        }
      ],
      "webUrl": "https://twitch-alerts.com/…",
      "liveChannels": [
        {
          "id": "123456",
          "login": "example",
          "displayName": "Example",
          "gameId": "506246",
          "gameName": "Fallout 76",
          "viewers": 4200,
          "dropsEnabled": true,
          "profileImageUrl": "https://static-cdn.jtvnw.net/jtv_user_pictures/example-profile_image.png",
          "streamId": "41234567890"
        }
      ],
      "liveChannelsReadAt": "2026-12-20T04:16:00.000Z",
      "version": 1,
      "changedAt": "2026-12-07T18:11:02.334Z",
      "…": "…"
    }
  ],
  "refreshedAt": "2026-12-20T04:16:01.662Z",
  "rateLimit": { "limit": 1, "remaining": 0, "resetAt": "2026-12-20T04:31:01.000Z" }
}
```

### 🎟️ `GET /rewards/campaigns`

Every reward campaign, started or upcoming: sitewide events, chat badges,
partner rewards and event collections. Its `status` is `UPCOMING` before
`startAt`, `ACTIVE` until `endAt`, then `EXPIRED`. Its `requirement` says
what it asks (`requiredMinutes`, `requiredSubs`, `requiredTurboSubs`,
`requiredEvents`), its `rewards` list every reward once, and `groups` the
rewards earned one group at a time, each with its own `requirement`,
`categories` and `repeat` (a reward a day is a group a day). It carries
`liveChannels` like a Drops campaign.

### 🏅 `GET /badges`

Every global Twitch chat badge, as Twitch lists it now: its `title`,
`description`, its picture in three sizes (`imageUrl1x` 18 px, `imageUrl2x`
36 px, `imageUrl4x` 72 px) and the date this API first saw it (`firstSeenAt`).

`requirement` tells **how to get the badge** (`null` when it is not known):

- `source`: `DROPS` when a Drops campaign gives the badge (it stays once the
  campaign has ended), `TWITCH_DESCRIPTION` when it is read in Twitch's own
  description of a subscription or watch badge.
- `requiredMinutes` and `requiredSubs`. `watchTimeOnly` is `true` exactly
  for a `DROPS` requirement earned by watching alone: the one filter a Drops
  miner needs.
- `gameId` and `gameName`, the first `channels` of the campaign
  (`channelCount` counts them all, `0` for any channel), `startAt`, `endAt`,
  `campaignId` and `campaignName`.
- For `DROPS` only: `repeat` (`{ everyHours, times }`, the watch time needed
  again each period), `categories` (any of them counts, each with its
  `boxArtUrl` once the scan has read it), `collection`
  (`{ chestSize, completeAll }` for a reward of an event collection) and
  `evolvesFrom` (the badge to equip before watching, a Pokémon evolution's
  previous stage).
- `liveChannels` and `liveChannelsReadAt`, read like a campaign's.

`availability` tells **when and how it can be earned** (`null` when this API
knows nothing of it): its `status` (`ACTIVE`, `UPCOMING`, `EXPIRED`,
`PERMANENT` or `REMOVED`), its `cost` (`FREE` to watch, `PAID`), its window
(`startAt`, `endAt`), its `event`, its `objectives` in English, the badge to
own first (`evolvesFrom`), the daily watch it asks (`watch`), the day Twitch
removed it (`removedAt`) and its `rarity` (tier, rank and wearers).

`upcoming` lists the badges announced before Twitch lists them, one item per
set, each with its `availability`. Once Twitch lists one, it moves to
`badges`.

<!-- prettier-ignore -->
```jsonc
// GET https://api.twitch-alerts.com/badges
{
  "badges": [
    {
      "setId": "apex-sigil",
      "versionId": "1",
      "title": "Apex Sigil",
      "description": "…",
      "imageUrl1x": "https://static-cdn.jtvnw.net/badges/v1/…/1",
      "imageUrl2x": "https://static-cdn.jtvnw.net/badges/v1/…/2",
      "imageUrl4x": "https://static-cdn.jtvnw.net/badges/v1/…/3",
      "clickAction": null,
      "clickUrl": null,
      "firstSeenAt": "2026-12-08T18:00:00.000Z",
      "requirement": {
        "source": "DROPS",
        "watchTimeOnly": true,
        "requiredMinutes": 30,
        "requiredSubs": 0,
        "gameId": "511224",
        "gameName": "Apex Legends",
        "channels": [],
        "channelCount": 0,
        "startAt": "2026-12-08T18:00:00.000Z",
        "endAt": "2026-12-18T17:59:59.999Z",
        "campaignId": "bf3d4861-62ea-4ff7-a080-c2c493890819",
        "campaignName": "Apex Legends Holiday Mode",
        "repeat": null,
        "categories": [{ "id": "511224", "name": "Apex Legends" }],
        "collection": null,
        "evolvesFrom": null,
        "liveChannels": [],
        "liveChannelsReadAt": null
      },
      "availability": {
        "status": "EXPIRED",
        "cost": "FREE",
        "startAt": "2026-12-08T18:00:00.000Z",
        "endAt": "2026-12-18T17:59:59.999Z",
        "event": { "title": "Apex Legends Holiday Mode" },
        "evolvesFrom": null,
        "objectives": ["Watch an eligible stream for 30 minutes"],
        "removedAt": null,
        "rarity": null,
        "watch": null
      },
      "webUrl": "https://twitch-alerts.com/badges/apex-sigil",
      "version": 1,
      "changedAt": "2026-12-08T20:40:00.287Z"
    }
  ],
  "upcoming": [],
  "refreshedAt": "2026-12-20T04:15:00.007Z",
  "rateLimit": { "limit": 1, "remaining": 0, "resetAt": "2026-12-20T04:32:00.000Z" }
}
```

### 🔢 `version` and `changedAt`

Every Drops campaign, reward campaign and badge carries two more fields:

- `version` starts at 1 and goes up by one **only when the item's content
  really changes**. A scan that reads the same data again never changes it,
  and neither do the fields that move on their own: `liveChannels`,
  `liveChannelsReadAt`, `status`, `webUrl`, `firstSeenAt` and a badge's
  `rarity`.
- `changedAt` is when the current `version` was first served (ISO 8601).

To tell whether a campaign or a badge really changed, compare its `version`
with the one you stored, instead of hashing the whole object: you get no false
« updated » alerts.

### 📜 History

Every element keeps each of its versions: `GET /history/drops/campaigns`,
`/history/drops`, `/history/rewards/campaigns`, `/history/badges` and
`/history/emotes`, the element named in the query (`?id=`). Each version has
its `snapshot` and `changes`, the fields that differ from the version before
it (`path`, `before`, `after`). Pages hold 20 versions, newest first
(`limit` up to 50); send `nextCursor` back as `cursor` for the older ones.
Each element's history has its own counter. Details in the
[reference](https://twitch-alerts.com/api).

---

## 🔑 Rate Limits and API Keys

Each route has its own counter.

| Client                                                                     | Limit, per route                  | Counted per                                    |
| -------------------------------------------------------------------------- | --------------------------------- | ---------------------------------------------- |
| Anonymous (no key)                                                         | **1 request every 15 minutes**    | IP address (an IPv6 address counts as its /64) |
| Free API key                                                               | **1 request per minute**          | API key                                        |
| API key of an account with the premium pass                                | **10 requests per minute**        | API key                                        |
| Official app signed in to the site (the miners, the alerts extension)      | **1 request every 2 minutes**     | Sign-in (one per installation)                 |

The premium pass comes with a subscription to the bots' Twitch channel (any
tier), a subscription to Kick Alerts' premium channel, or a pass bought on the
site, for as long as it runs. The higher limit applies to every key of the
account.

The drops and rewards are refreshed every 60 seconds, the badges every 5
minutes: calling more often returns the same answer.

**Create an API key** at [twitch-alerts.com/api/keys](https://twitch-alerts.com/api/keys):
sign in to twitch-alerts.com, then create a key named after your bot or site
(it starts with `tak_`; 3 active keys, 10 with the premium pass). Copy it
when it is shown, only once. Keys created on dropsalerts.com (`jdk_…`) were
carried over and keep working. Send it with every request, in one of these
headers:

```http
X-API-Key: tak_...
Authorization: Bearer tak_...
```

Keep your key on your server: never ship it in a browser or a mobile app.

Every answer carries its limit, in its headers and in its `rateLimit` field:

```http
RateLimit-Limit: 1
RateLimit-Remaining: 0
RateLimit-Reset: 874
RateLimit-Policy: 1;w=900
```

`RateLimit-Reset` counts the seconds until the whole allowance is back;
`rateLimit.resetAt` gives the same moment as a date. `RateLimit-Policy` is
`<limit>;w=<window in seconds>`: poll every window divided by the limit.

Past the limit, the API answers `429 Too Many Requests` with a `Retry-After`
header (seconds to wait) and a
[`TwitchAlertsApiErrorType`](#twitch-alerts-api-error-type) body. A refused
call still counts: wait for `Retry-After` before calling again.

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 874

{ "code": "RATE_LIMITED" }
```

A key that is unknown, revoked or disabled is not refused: the call counts as
anonymous, against the limit of your IP address, and the answer carries
`X-API-Key-Status: invalid`. Past that limit, the code is
`INVALID_API_KEY_RATE_LIMITED`: fix the key.

### 🔁 ETag and free `304`

Every answer carries an `ETag` header, the tag of its list, changing roughly
every minute as `liveChannels` refresh, not only when the rest of the data
changes. Send it back in `If-None-Match`: while the list has not changed, the
API answers `304 Not Modified`, with no body, and the call does not count
against your limit. To know which items really changed in a new answer,
compare their [`version`](#-version-and-changedat).

```http
GET /drops/campaigns HTTP/1.1
Host: api.twitch-alerts.com
X-API-Key: tak_...
If-None-Match: <the ETag of your last answer>

HTTP/1.1 304 Not Modified
```

Poll with `If-None-Match`: you only spend your allowance when the list changes.

### ⚠️ Errors

Every error answers a `{ "code": "..." }` body
([`TwitchAlertsApiErrorType`](#twitch-alerts-api-error-type)): build on
`code`, never on a message.

| Status | `code`                         | Meaning                                                                                                                                                         |
| ------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `401`  | `NOT_AUTHENTICATED`            | An access token was sent, and it is unknown, expired or revoked: refresh it, or sign in again. An API key never gets this answer.                               |
| `404`  | `NOT_FOUND`                    | The route does not exist.                                                                                                                                       |
| `429`  | `RATE_LIMITED`                 | Too many requests on this route: wait the seconds given by `Retry-After`.                                                                                       |
| `429`  | `INVALID_API_KEY_RATE_LIMITED` | Too many requests, and the `X-API-Key` header holds an unknown, revoked or disabled key: the call counted as anonymous. Fix the key, or wait for `Retry-After`. |
| `500`  | `INTERNAL_SERVER_ERROR`        | The server failed: retry later.                                                                                                                                 |
| `503`  | `SERVICE_UNAVAILABLE`          | No list is loaded yet, right after a restart of the API (nothing is spent): retry after `Retry-After`.                                                          |

---

## 📋 Request Examples

### curl

```sh
# Anonymous: 1 request every 15 minutes per route
curl https://api.twitch-alerts.com/drops/campaigns

# With an API key
curl -H "X-API-Key: $TWITCH_ALERTS_API_KEY" https://api.twitch-alerts.com/rewards/campaigns

# With the headers: ETag, RateLimit-*
curl -i -H "X-API-Key: $TWITCH_ALERTS_API_KEY" https://api.twitch-alerts.com/drops/campaigns

# A free 304 while the list has not changed
curl -i -H "X-API-Key: $TWITCH_ALERTS_API_KEY" -H "If-None-Match: $ETAG" https://api.twitch-alerts.com/drops/campaigns

# The Twitch badges and how to get them
curl -H "X-API-Key: $TWITCH_ALERTS_API_KEY" https://api.twitch-alerts.com/badges
```

### TypeScript `fetch`

The types come from [`types.ts`](types.ts).

#### Fetch Twitch Drops campaigns

```ts
const response = await fetch("https://api.twitch-alerts.com/drops/campaigns");

if (!response.ok) {
  const error = (await response.json()) as TwitchAlertsApiErrorType;

  throw new Error(`HTTP error: ${response.status} (${error.code})`);
}

const { campaigns, refreshedAt, rateLimit } =
  (await response.json()) as TwitchDropsResponseType;

console.log(`${campaigns.length} campaign(s), scan of ${refreshedAt}`);

// The list holds the upcoming campaigns too: `ACTIVE` ones can be earned now.
const started = campaigns.filter((campaign) => campaign.status === "ACTIVE");

for (const campaign of started) {
  console.log(`${campaign.game.name}: ${campaign.name}, until ${campaign.endAt}`);
}

console.log(
  `${rateLimit.remaining}/${rateLimit.limit} left, full again at ${rateLimit.resetAt}`,
);
```

#### Fetch Twitch reward campaigns with an API key

```ts
const response = await fetch("https://api.twitch-alerts.com/rewards/campaigns", {
  headers: {
    "X-API-Key": process.env.TWITCH_ALERTS_API_KEY ?? "",
  },
});

if (response.status === 429) {
  const seconds = Number(response.headers.get("Retry-After"));

  throw new Error(`Rate limited, retry in ${seconds} s`);
}

if (!response.ok) {
  const error = (await response.json()) as TwitchAlertsApiErrorType;

  throw new Error(`HTTP error: ${response.status} (${error.code})`);
}

const { campaigns, refreshedAt } =
  (await response.json()) as TwitchRewardsResponseType;

console.log(`Scan of ${refreshedAt}`);

for (const campaign of campaigns) {
  console.log(`${campaign.name}, until ${campaign.endAt}`);
}
```

#### Fetch the Twitch badges you can earn by watching right now

```ts
const response = await fetch("https://api.twitch-alerts.com/badges", {
  headers: {
    "X-API-Key": process.env.TWITCH_ALERTS_API_KEY ?? "",
  },
});

if (!response.ok) {
  const error = (await response.json()) as TwitchAlertsApiErrorType;

  throw new Error(`HTTP error: ${response.status} (${error.code})`);
}

const { badges, refreshedAt } =
  (await response.json()) as TwitchBadgesResponseType;

const available = badges.filter(
  ({ requirement, availability }) =>
    requirement?.watchTimeOnly && availability?.status === "ACTIVE",
);

console.log(`${available.length} badge(s) to get, read of ${refreshedAt}`);

for (const { title, requirement } of available) {
  const { repeat, categories, requiredMinutes, gameName } = requirement!;
  const days = repeat ? `, ${repeat.times} times (every ${repeat.everyHours} h)` : "";
  const where = categories?.length ? `${categories.length} categories` : gameName;

  console.log(`${title}: ${requiredMinutes} min on ${where}${days}`);
}
```

#### Poll for changes with the `ETag`

```ts
let etag: string | null = null;
let latest: TwitchDropsResponseType | null = null;

const refreshDrops = async (): Promise<TwitchDropsResponseType | null> => {
  const response = await fetch("https://api.twitch-alerts.com/drops/campaigns", {
    headers: {
      "X-API-Key": process.env.TWITCH_ALERTS_API_KEY ?? "",
      ...(etag ? { "If-None-Match": etag } : {}),
    },
  });

  // Nothing changed since the last answer: free, keep your copy.
  if (response.status === 304) {
    return latest;
  }

  if (!response.ok) {
    const error = (await response.json()) as TwitchAlertsApiErrorType;

    throw new Error(`HTTP error: ${response.status} (${error.code})`);
  }

  etag = response.headers.get("ETag");
  latest = (await response.json()) as TwitchDropsResponseType;

  return latest;
};
```

#### Tell which campaigns really changed with `version`

```ts
const knownVersions = new Map<string, number>();

const changedCampaigns = ({ campaigns }: TwitchDropsResponseType) =>
  campaigns.filter((campaign) => {
    const known = knownVersions.get(campaign.id);

    knownVersions.set(campaign.id, campaign.version ?? 0);

    // New campaign, or its content changed: live channels never count.
    return known !== campaign.version;
  });
```

---

## 📦 JSON Snapshots in This Repository

[`drops.json`](drops.json), [`rewards.json`](rewards.json) and
[`badges.json`](badges.json) are snapshots of `GET /drops/campaigns`,
`GET /rewards/campaigns` and `GET /badges`, in the same flat format
([`TwitchDropsSnapshotType`](types.ts), [`TwitchRewardsSnapshotType`](types.ts)
and [`TwitchBadgesSnapshotType`](types.ts)). A GitHub Actions workflow
fetches them every 15 minutes and commits them only when their content
changes, so:

- `refreshedAt` is the scan the snapshot comes from, not the latest scan;
- `rateLimit` is absent: it would be the workflow's own allowance;
- `liveChannels` and `liveChannelsReadAt` (campaigns and badge requirements)
  and a badge's `availability.rarity` are absent: they move on their own, and
  keeping them would make the workflow commit every run even when nothing
  changed;
- each campaign's `status` is the one at the time of the snapshot: an
  `UPCOMING` campaign whose `startAt` has passed since then has started;
- `version` and `changedAt` are kept;
- a run the API refuses (`429`) or cannot answer (`5xx`, no answer in time)
  keeps the last snapshot and tries again 15 minutes later.

The Git history of this repository is the archive: `git log -p drops.json`
shows every real change.

Read them from GitHub when a delay of a few minutes is fine:

```sh
curl https://raw.githubusercontent.com/SunkwiBOT/twitch-drops-api/main/drops.json
curl https://raw.githubusercontent.com/SunkwiBOT/twitch-drops-api/main/rewards.json
curl https://raw.githubusercontent.com/SunkwiBOT/twitch-drops-api/main/badges.json
```

---

## 🗂️ API Response Types

Every type is in [`types.ts`](types.ts), built from the API's
[OpenAPI 3.1 document](https://api.twitch-alerts.com/openapi.json), each
field with its description.

<a id="twitch-drops-response-type"></a>

### `TwitchDropsResponseType`

The answer of `GET /drops/campaigns`: `campaigns`
(`TwitchDropCampaignType[]`, each with its `game`
(`TwitchCategoryType`), its `owner` (`TwitchPublisherType`), its `drops`
(`TwitchDropType[]`, each with its `rewards`, `TwitchDropRewardType[]`) and
its `liveChannels` (`TwitchLiveChannelType[]`)), `refreshedAt` and
`rateLimit` (`RateLimitType`).

<a id="twitch-rewards-response-type"></a>

### `TwitchRewardsResponseType`

The answer of `GET /rewards/campaigns`: `campaigns`
(`TwitchRewardCampaignType[]`, each with its `requirement`
(`TwitchRewardRequirementType`), its `rewards` (`TwitchRewardType[]`) and its
`groups` (`TwitchRewardGroupType[]`)), `refreshedAt` and `rateLimit`.

<a id="twitch-badges-response-type"></a>

### `TwitchBadgesResponseType`

The answer of `GET /badges`: `badges` (`TwitchBadgeType[]`, each with its
`requirement` (`TwitchBadgeRequirementType`) and its `availability`
(`TwitchBadgeAvailabilityType`)), `upcoming` (`TwitchUpcomingBadgeType[]`),
`refreshedAt` and `rateLimit`.

<a id="twitch-alerts-api-error-type"></a>

### `TwitchAlertsApiErrorType`

```ts
type TwitchAlertsApiErrorCode =
  | "NOT_AUTHENTICATED"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "INVALID_API_KEY_RATE_LIMITED"
  | "SERVICE_UNAVAILABLE"
  | "INTERNAL_SERVER_ERROR";

/** Body of every error answer. */
type TwitchAlertsApiErrorType = {
  code: TwitchAlertsApiErrorCode;
};
```

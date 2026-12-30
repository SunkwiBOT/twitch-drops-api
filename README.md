<div align="center">
  <h1>
    <a href="https://ttv-alerts.com/api"><img src=".github/assets/logo.svg" alt="Twitch Alerts logo" width="128" height="128"></a>
    <br/>
    Twitch Drops API
  </h1>
  🎁 A free public API of every <b><a href="https://www.twitch.tv/drops/campaigns">Twitch Drops</a></b> campaign, reward campaign and global chat badge, refreshed every minute
  <br/><br/>
  <a href="https://ttv-alerts.com">Website 🌐</a> &emsp; <a href="https://ttv-alerts.com/api">Documentation ✨</a> &emsp; <a href="https://ttv-alerts.com/api/keys">API keys 🔑</a> &emsp; <a href="https://discord.com/application-directory/1041679706988228639">Twitch Alerts 🔔</a> &emsp; <a href="https://ttv-alerts.com/twitch-miner">Twitch Miner ⛏️</a>
</div>

<br/>

<p align="center">
  <a href="https://api.ttv-alerts.com/health"><img src="https://img.shields.io/website?url=https%3A%2F%2Fapi.ttv-alerts.com%2Fhealth&label=API&up_message=online&down_message=offline" alt="API status" /></a>
  <a href="https://github.com/SunkwiBOT/twitch-drops-api"><img src="https://komarev.com/ghpvc/?username=SunkwiBOT-twitch-drops-api&label=Repository%20Views&color=brightgreen&style=flat" alt="Repository views" /></a>
  <a href="https://github.com/SunkwiBOT/twitch-drops-api"><img src="https://img.shields.io/github/stars/SunkwiBOT/twitch-drops-api?style=flat" alt="GitHub stars" /></a>
</p>

## About

The [Twitch Alerts](https://ttv-alerts.com) API, on
`https://api.ttv-alerts.com`, has three main routes:
[`GET /drops/campaigns`](#-get-dropscampaigns),
[`GET /rewards/campaigns`](#%EF%B8%8F-get-rewardscampaigns) and
[`GET /badges`](#-get-badges).

**Features**

- Every Drops campaign and every reward campaign, started or upcoming.
- Every global chat badge, with its pictures, how to get it and when it can
  be earned.
- The channels live now for each campaign ([Live channels](#-live-channels)).
- No sign-up needed; an API key raises the limit
  ([Rate Limits and API Keys](#-rate-limits-and-api-keys)).
- An `ETag` on every answer: while the list has not changed, asking again
  answers a free `304 Not Modified` ([ETag and free `304`](#-etag-and-free-304)).
- The history of every campaign, Drop and badge: each version and what
  changed ([History](#-history)).
- A reference with a console to try every route:
  [ttv-alerts.com/api](https://ttv-alerts.com/api), and its
  [OpenAPI 3.1 document](https://api.ttv-alerts.com/openapi.json).

> **Note**: This API is used in [Twitch Alerts 🔔](https://discord.com/application-directory/1041679706988228639), a Discord bot that allows users to:
>
> - Receive notifications when a Twitch streamer goes live.
> - Get alerts about available Twitch Drops for some categories or all of them.

You can invite the bot to your Discord server using the following links:

- [Discord.com](https://discord.com/application-directory/1041679706988228639)
- [Top.gg](https://top.gg/bot/1041679706988228639)

---

## ⛏️ Twitch Miner

<p align="center">
  <a href="https://ttv-alerts.com/twitch-miner"><img src="https://raw.githubusercontent.com/SunkwiBOT/twitch-miner/main/ui/public/app-icon.png" alt="Twitch Miner logo" width="80" height="80"></a>
</p>

[**Twitch Miner**](https://ttv-alerts.com/twitch-miner)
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
  <a href="https://ttv-alerts.com/twitch-miner"><img src="https://raw.githubusercontent.com/SunkwiBOT/twitch-miner/main/docs/media/en/presentation.avif" alt="Video overview of Twitch Miner"></a>
</p>

---

## 🌐 API Endpoints

| Endpoint                                                                                 | Response body                                                | Refresh interval |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ---------------- |
| [`GET /drops/campaigns`](https://api.ttv-alerts.com/drops/campaigns)                  | [`TwitchDropsResponseType`](#twitch-drops-response-type)     | 60 seconds       |
| [`GET /rewards/campaigns`](https://api.ttv-alerts.com/rewards/campaigns)              | [`TwitchRewardsResponseType`](#twitch-rewards-response-type) | 60 seconds       |
| [`GET /badges`](https://api.ttv-alerts.com/badges)                                    | [`TwitchBadgesResponseType`](#twitch-badges-response-type)   | 5 minutes        |

The API also has Twitch's global emotes (`GET /emotes`) and the history of each
element ([History](#-history)): see the
[reference](https://ttv-alerts.com/api).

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
ones), its [`liveChannels`](#-live-channels), and its `drops`. Each Drop says
what it asks: watch time (`requiredMinutes`, one period's when it has a
`repeat`), subscriptions (`requiredSubs`) or an event in the stream
(`eventTriggered`), and the Drops to earn first (`requiresDropIds`). Its
`rewards` each say what they are, in two fields:

- `kind`, the value to rely on: `IN_GAME_ITEM`, `BADGE` (a chat badge),
  `EMOTE` (a chat emote) or `UNKNOWN`.
- `distributionType`, Twitch's own type of the reward, as is
  (`DIRECT_ENTITLEMENT`, `BADGE`, `EMOTE`…), `null` when Twitch gives none. For
  a type this API does not know yet, `kind` is `UNKNOWN` and this field says
  what Twitch calls it. Its values are Twitch's and can change without notice.

An emote reward:

<!-- prettier-ignore -->
```jsonc
{ "id": "…", "name": "WoTSteve", "kind": "EMOTE", "distributionType": "EMOTE", "imageUrl": "…", "claimLimit": 1, "…": "…" }
```

**Filter by kind**: `?kind=` keeps the campaigns with at least one reward of
that kind, or of any of several kinds separated by commas. A campaign returned
keeps all its Drops. An unknown kind answers `400`.

```sh
# The campaigns that give an emote or a chat badge
curl "https://api.ttv-alerts.com/drops/campaigns?kind=EMOTE,BADGE"
```

<!-- prettier-ignore -->
```jsonc
// GET https://api.ttv-alerts.com/drops/campaigns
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
          "eventTriggered": false,
          "repeat": null,
          "requiresDropIds": [],
          "rewards": [
            { "id": "…", "name": "…", "kind": "IN_GAME_ITEM", "distributionType": "DIRECT_ENTITLEMENT", "imageUrl": "…", "claimLimit": 1, "…": "…" }
          ],
          "startAt": "2026-12-01T17:00:00.000Z",
          "endAt": "2026-12-28T16:59:59.999Z"
        }
      ],
      "webUrl": "https://ttv-alerts.com/…",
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
`startAt`, `ACTIVE` until `endAt`, then `EXPIRED` (`UNKNOWN` when its dates
do not tell). Its `game` is `null` for a sitewide one. Its `requirement` says
what it asks (`requiredMinutes`, `requiredSubs`, `requiredTurboSubs`,
`requiredEvents`), its `rewards` list every reward once, and `groups` the
rewards earned one group at a time, each with its own `requirement`,
`categories` and `repeat` (a reward a day is a group a day). It has its own
[`liveChannels`](#-live-channels), also when it is about one category.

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
  `campaignId`, `campaignName` and `campaignImageUrl`.
- For `DROPS` only: `repeat` (`{ everyHours, times }`, the watch time needed
  again each period), `categories` (any of them counts, each with its
  `boxArtUrl` once the scan has read it), `collection`
  (`{ chestSize, completeAll }` for a reward of an event collection) and
  `evolvesFrom` (the badge to equip before watching, a Pokémon evolution's
  previous stage).
- `liveChannels` and `liveChannelsReadAt`, those of its campaign
  ([Live channels](#-live-channels)).

`availability` tells **when and how it can be earned** (`null` when this API
knows nothing of it): its `status` (`ACTIVE`, `UPCOMING`, `EXPIRED`,
`PERMANENT` or `REMOVED`, `null` when unknown), its `cost` (`FREE` or
`PAID`), its window (`startAt`, `endAt`), its `event`, its `objectives` in
English, the badge to own first (`evolvesFrom`), the daily watch it asks
(`watch`), the day Twitch removed it (`removedAt`) and its `rarity` (tier,
rank and wearers).

`upcoming` lists the badges announced before Twitch lists them, one item per
set, each with its `availability`. Once Twitch lists one, it moves to
`badges`.

<!-- prettier-ignore -->
```jsonc
// GET https://api.ttv-alerts.com/badges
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
        "campaignImageUrl": null,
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
      "webUrl": "https://ttv-alerts.com/badges/apex-sigil",
      "version": 1,
      "changedAt": "2026-12-08T20:40:00.287Z"
    }
  ],
  "upcoming": [],
  "refreshedAt": "2026-12-20T04:15:00.007Z",
  "rateLimit": { "limit": 1, "remaining": 0, "resetAt": "2026-12-20T04:32:00.000Z" }
}
```

### 📺 Live channels

Every campaign, and every badge `requirement` with a campaign, has
`liveChannels`: channels live now that count for it, read once a minute.

| Campaign                                    | Channels in `liveChannels`                                                                       |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Drops campaign, some channels only          | The `allowed` channels live in its category.                                                     |
| Drops campaign, any channel of its category | Up to 30, with Drops enabled.                                                                    |
| Reward campaign, sitewide                   | Up to 100 for each of its categories.                                                            |
| Reward campaign of one category             | Up to 30 on which Twitch offers it, among the channels its text names and the most watched ones. |

`liveChannelsReadAt` tells what an empty list means:

- a date: the list was read then, and no channel counted. For a reward
  campaign of one category, none of the channels asked offers it now;
- `null`: the list was not read yet, so an empty one says nothing.

Each channel has `id`, `login`, `displayName`, `gameId` and `gameName` (the
category it is streaming), `viewers`, `dropsEnabled`, `profileImageUrl` and
`streamId` (both `null` when unknown).

Sort by `viewers` if you need the most watched first.

### 🔢 `version` and `changedAt`

Every Drops campaign, reward campaign and badge carries two more fields:

- `version` starts at 1 and goes up by one **only when the item's content
  really changes**. A scan that reads the same data again never changes it,
  and neither do the fields that move on their own: `liveChannels`,
  `liveChannelsReadAt`, a campaign's `status`, `webUrl`, `firstSeenAt`, an
  allowed channel's `displayName`, a reward's `distributionType`, and a
  badge's `rarity`, `campaignImageUrl` and category `boxArtUrl`.
- `changedAt` is when the current `version` was first served (ISO 8601).

To tell whether a campaign or a badge really changed, compare its `version`
with the one you stored, instead of hashing the whole object: you get no false
« updated » alerts.

### 📜 History

Every element keeps each of its versions:

| Endpoint                          | Query                                                             |
| --------------------------------- | ----------------------------------------------------------------- |
| `GET /history/drops/campaigns`    | `?id=` of the campaign                                            |
| `GET /history/drops`              | `?id=` of the Drop                                                |
| `GET /history/rewards/campaigns`  | `?id=` of the reward campaign                                     |
| `GET /history/badges`             | `?setId=&versionId=` of the badge                                 |
| `GET /history/emotes`             | `?id=` of the emote; without it, the latest changes of every emote |

Each version has its `change` (`CREATED`, `UPDATED`, `REMOVED` or `BACK`), its
`createdAt`, its `snapshot` and `changes`, the fields that differ from the
version before it (`path`, `before`, `after`). Pages hold 20 versions, newest
first (`limit` up to 50); send `nextCursor` back as `cursor` for the older
ones, until it is `null`. Each element's history has its own counter. Details
in the [reference](https://ttv-alerts.com/api).

---

## 🔑 Rate Limits and API Keys

Each route has its own counter.

| Client                                                                     | Limit, per route                  | Counted per                                    |
| -------------------------------------------------------------------------- | --------------------------------- | ---------------------------------------------- |
| Anonymous (no key)                                                         | **1 request every 15 minutes**    | IP address (an IPv6 address counts as its /64) |
| Free API key                                                               | **1 request per minute**          | API key                                        |
| API key of an account with the premium pass                                | **10 requests per minute**        | API key                                        |
| Official app signed in to the site (the miners, the alerts extension)      | **2 requests every 4 minutes**    | Sign-in (one per installation)                 |

The premium pass comes with a subscription to the bots' Twitch channel (any
tier), a subscription to Kick Alerts' premium channel, or a pass bought on the
site, for as long as it runs. Link the account that has it on your account
page (for a Kick subscription, your Discord account too): the higher limit
then applies to every key of the account.

**Create an API key** at [ttv-alerts.com/api/keys](https://ttv-alerts.com/api/keys):
sign in to ttv-alerts.com, then create a key named after your bot or site
(it starts with `tak_`; 3 active keys, 10 with the premium pass; when the
pass ends, only the 3 oldest keep working). Copy it when it is shown, only
once. Send it with every request, in one of these headers:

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
X-Last-Updated-At: 2026-12-20T04:16:01.662Z
X-Refresh-Interval-Seconds: 60
```

`RateLimit-Reset` counts the seconds until the whole allowance is back;
`rateLimit.resetAt` gives the same moment as a date. `RateLimit-Policy` is
`<limit>;w=<window in seconds>`: poll every window divided by the limit.
`X-Last-Updated-At` is the list's `refreshedAt`, and
`X-Refresh-Interval-Seconds` the time between two reads of Twitch: calling
more often returns the same data.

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
Host: api.ttv-alerts.com
X-API-Key: tak_...
If-None-Match: <the ETag of your last answer>

HTTP/1.1 304 Not Modified
```

Poll with `If-None-Match`: you only spend your allowance when the list changes.

### ⚠️ Errors

Every error answers a `{ "code": "..." }` body: build on `code`, never on a
message.

| Status | `code`                         | Meaning                                                                                                                                                         |
| ------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `400`  | `VALIDATION_FAILED`            | A query parameter cannot be read (`kind` of `/drops/campaigns`; an id, `cursor` or `limit` of a history route).                                                 |
| `401`  | `NOT_AUTHENTICATED`            | An access token was sent, and it is unknown, expired or revoked: refresh it, or sign in again.                                                                  |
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
curl https://api.ttv-alerts.com/drops/campaigns

# With an API key, and the headers of the answer (ETag, RateLimit-*)
curl -i -H "X-API-Key: $TWITCH_ALERTS_API_KEY" https://api.ttv-alerts.com/drops/campaigns

# A free 304 while the list has not changed
curl -i -H "X-API-Key: $TWITCH_ALERTS_API_KEY" -H "If-None-Match: $ETAG" https://api.ttv-alerts.com/drops/campaigns
```

### TypeScript `fetch`

The types come from [`types.ts`](types.ts). The first three examples share
this function:

```ts
const getList = async <T>(path: string): Promise<T> => {
  const apiKey = process.env.TWITCH_ALERTS_API_KEY;
  const response = await fetch(`https://api.ttv-alerts.com${path}`, {
    headers: apiKey ? { "X-API-Key": apiKey } : {},
  });

  if (!response.ok) {
    const { code } = (await response.json()) as TwitchAlertsApiErrorType;
    const seconds = response.headers.get("Retry-After");

    throw new Error(
      `HTTP ${response.status} (${code})${seconds ? `, retry in ${seconds} s` : ""}`,
    );
  }

  return (await response.json()) as T;
};
```

#### Fetch Twitch Drops campaigns

```ts
const { campaigns, refreshedAt, rateLimit } =
  await getList<TwitchDropsResponseType>("/drops/campaigns");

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

#### Fetch Twitch reward campaigns and where to watch them

```ts
const { campaigns } =
  await getList<TwitchRewardsResponseType>("/rewards/campaigns");

for (const { name, liveChannels, liveChannelsReadAt } of campaigns) {
  if (liveChannelsReadAt === null) {
    console.log(`${name}: live channels not read yet`);
    continue;
  }

  const [top] = liveChannels.toSorted((a, b) => b.viewers - a.viewers);

  console.log(
    `${name}: ${top ? `${liveChannels.length} live, most watched: ${top.login}` : "no live channel found"}`,
  );
}
```

#### Fetch the Twitch badges you can earn by watching right now

```ts
const { badges, refreshedAt } =
  await getList<TwitchBadgesResponseType>("/badges");

const available = badges.filter(
  ({ requirement, availability }) =>
    requirement?.watchTimeOnly && availability?.status === "ACTIVE",
);

console.log(`${available.length} badge(s) to get, read of ${refreshedAt}`);

for (const { title, requirement } of available) {
  const { repeat, categories, requiredMinutes, gameName } = requirement!;
  const days = repeat ? `, ${repeat.times} times (every ${repeat.everyHours ?? "?"} h)` : "";
  const where = categories?.length ? `${categories.length} categories` : gameName;

  console.log(`${title}: ${requiredMinutes} min on ${where}${days}`);
}
```

#### Poll for changes with the `ETag`

```ts
let etag: string | null = null;
let latest: TwitchDropsResponseType | null = null;

const refreshDrops = async (): Promise<TwitchDropsResponseType | null> => {
  const response = await fetch("https://api.ttv-alerts.com/drops/campaigns", {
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

    // Absent while the history cannot be read: keep the version you know.
    if (campaign.version === undefined) {
      return false;
    }

    knownVersions.set(campaign.id, campaign.version);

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
fetches them and commits them only when their content changes. It is planned
every 15 minutes, but GitHub starts it only a few times a day, so a snapshot
can be several hours old:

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
  keeps the last snapshot until the next run.

The Git history of this repository is the archive: `git log -p drops.json`
shows every real change.

Read them from GitHub when a delay of several hours is fine, else call the
API:

```sh
curl https://raw.githubusercontent.com/SunkwiBOT/twitch-drops-api/main/drops.json
curl https://raw.githubusercontent.com/SunkwiBOT/twitch-drops-api/main/rewards.json
curl https://raw.githubusercontent.com/SunkwiBOT/twitch-drops-api/main/badges.json
```

---

## 🗂️ API Response Types

Every type is in [`types.ts`](types.ts), each field with its description from
the API's [OpenAPI 3.1 document](https://api.ttv-alerts.com/openapi.json).

<a id="twitch-drops-response-type"></a>

### `TwitchDropsResponseType`

The answer of `GET /drops/campaigns`. Its items: `TwitchDropCampaignType`,
with `TwitchCategoryType`, `TwitchPublisherType`, `TwitchDropType`,
`TwitchDropRewardType` and `TwitchLiveChannelType`.

<a id="twitch-rewards-response-type"></a>

### `TwitchRewardsResponseType`

The answer of `GET /rewards/campaigns`. Its items: `TwitchRewardCampaignType`,
with `TwitchRewardRequirementType`, `TwitchRewardType`,
`TwitchRewardGroupType` and `TwitchLiveChannelType`.

<a id="twitch-badges-response-type"></a>

### `TwitchBadgesResponseType`

The answer of `GET /badges`. Its items: `TwitchBadgeType` and
`TwitchUpcomingBadgeType`, with `TwitchBadgeRequirementType` and
`TwitchBadgeAvailabilityType`.

<a id="twitch-alerts-api-error-type"></a>

### `TwitchAlertsApiErrorType`

The body of every error answer: its `code`, one of those of the
[Errors](#%EF%B8%8F-errors) table (`TwitchAlertsApiErrorCode`).

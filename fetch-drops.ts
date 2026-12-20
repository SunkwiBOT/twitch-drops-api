import { fetchDrops, toDropsSnapshot, writeSnapshot } from "./snapshot";

// A failed call throws before anything is written: the script exits
// non-zero and drops.json keeps its last snapshot.
const answer = await fetchDrops();
const written = writeSnapshot("drops.json", toDropsSnapshot(answer));
const countOf = (status: string) =>
  answer.campaigns.filter((campaign) => campaign.status === status).length;

console.log(
  `drops.json ${written ? "updated" : "unchanged"}: [${countOf("ACTIVE")}] started and [${countOf("UPCOMING")}] upcoming campaign(s), scan of [${answer.refreshedAt ?? "unknown"}]`,
);

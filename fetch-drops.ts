import { fetchDrops, toDropsSnapshot, writeSnapshot } from "./snapshot";

// A refused or failed call keeps drops.json as it is and exits 0; an answer
// off the contract or a broken write exits non-zero.
const answer = await fetchDrops();

if (answer) {
  const written = writeSnapshot("drops.json", toDropsSnapshot(answer));
  const countOf = (status: string) =>
    answer.campaigns.filter((campaign) => campaign.status === status).length;

  console.log(
    `drops.json ${written ? "updated" : "unchanged"}: [${countOf("ACTIVE")}] started and [${countOf("UPCOMING")}] upcoming campaign(s), scan of [${answer.refreshedAt ?? "unknown"}]`,
  );
}

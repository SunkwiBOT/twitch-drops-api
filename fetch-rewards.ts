import { fetchRewards, toRewardsSnapshot, writeSnapshot } from "./snapshot";

// A refused or failed call keeps rewards.json as it is and exits 0; an answer
// off the contract or a broken write exits non-zero.
const answer = await fetchRewards();

if (answer) {
  const written = writeSnapshot("rewards.json", toRewardsSnapshot(answer));

  console.log(
    `rewards.json ${written ? "updated" : "unchanged"}: [${answer.campaigns.length}] campaign(s), scan of [${answer.refreshedAt ?? "unknown"}]`,
  );
}

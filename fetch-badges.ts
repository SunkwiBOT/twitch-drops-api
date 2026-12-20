import { fetchBadges, toBadgesSnapshot, writeSnapshot } from "./snapshot";

// A refused or failed call keeps badges.json as it is and exits 0; an answer
// off the contract or a broken write exits non-zero.
const answer = await fetchBadges();

if (answer) {
  const written = writeSnapshot("badges.json", toBadgesSnapshot(answer));

  console.log(
    `badges.json ${written ? "updated" : "unchanged"}: [${answer.badges.length}] badge(s) and [${answer.upcoming.length}] upcoming, read of [${answer.refreshedAt ?? "unknown"}]`,
  );
}

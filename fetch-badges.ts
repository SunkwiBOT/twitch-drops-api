import { fetchBadges, toBadgesSnapshot, writeSnapshot } from "./snapshot";

// A failed call throws before anything is written: the script exits
// non-zero and badges.json keeps its last snapshot.
const answer = await fetchBadges();
const written = writeSnapshot("badges.json", toBadgesSnapshot(answer));

console.log(
  `badges.json ${written ? "updated" : "unchanged"}: [${answer.badges.length}] badge(s) and [${answer.upcoming.length}] upcoming, read of [${answer.refreshedAt ?? "unknown"}]`,
);

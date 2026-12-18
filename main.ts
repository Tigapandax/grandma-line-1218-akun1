// thinking: A real grandma text has a greeting, practical food logistics,
// and a signed sign-off, so the joke should live inside that format rather
// than mocking her typing. Soup in the freezer is peak grandma care; the
// humor needs one specific obstacle that turns pickup into a small mission.
// Keeping it to one short line under 120 chars makes it read in one glance,
// exactly like a text you'd screenshot and send to the family.
// thinking_revised: The draft was warm but joke-free. Revised so the soup
// carries an all-caps freezer label aimed at a named rival, Gary: the caps
// label is the authentic grandma artifact, "You are not Gary, dear" is her
// reassuring logic, and "Come get it first" turns pickup into a race
// against Gary. The signed "Love, Grandma" keeps her voice intact.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 120;
const entry =
  "Dear, your soup is in the freezer labeled DO NOT TOUCH, GARY. You are not Gary, dear. Come get it first. Love, Grandma";

if (entry.length < 1 || entry.length > CAP) {
  throw new Error(`entry length ${entry.length} outside 1..${CAP}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}/${CAP}`);

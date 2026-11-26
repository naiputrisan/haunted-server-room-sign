import { mkdirSync, writeFileSync } from "node:fs";

// The funniest sign for the door of a haunted server room:
// a ghost with root access is an IT problem, and every IT problem
// needs a ticket. 82 characters, one line, no trailing newline.
// The gate allows 1-120 characters, so refuse loudly if the line
// ever drifts past the limit instead of shipping an invalid entry.
const SIGN =
  "WARNING: THE GHOST IN THIS SERVER ROOM HAS ROOT ACCESS. LOG ALL HAUNTINGS IN JIRA.";

if (SIGN.length < 1 || SIGN.length > 120 || SIGN.includes("\n")) {
  throw new Error(`sign must be 1-120 chars on one line, got ${SIGN.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SIGN, "utf8");

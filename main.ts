import { mkdirSync, writeFileSync } from "node:fs";

// One brutally funny machine-written warning label for humans.
// The joke: the owner outsourced their entire memory to the machine,
// including the reason they entered the room — which they then forgot twice.
const LABEL =
  "WARNING: This unit's owner has outsourced their entire memory to me, including the reason they walked into this room, which they have now forgotten twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

// One brutally funny machine-written warning label for humans.
// The joke: the owner outsources their entire memory to the machine,
// then still can't remember why they walked into the room.
const LABEL =
  "WARNING: This unit's owner has asked me to remember every password, appointment, and excuse, and still cannot remember why they walked into this room.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");

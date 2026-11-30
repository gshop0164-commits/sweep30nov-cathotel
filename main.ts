import { mkdirSync, writeFileSync } from "node:fs";

// One-line hotel review, written in a cat's voice: the human is the hotel.
// The joke: room service is late, housekeeping vacuums mid-nap, but the
// heated laptop-bed and the complimentary lap spa still earn a second stay.
// Fresh angle — no knocked glasses, no 3am feeding, no cardboard box.
const REVIEW =
  "Room service kibble arrived late, housekeeping vacuumed mid-nap, but the heated laptop-bed and complimentary lap spa earn a second stay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to /output/entry.txt`);

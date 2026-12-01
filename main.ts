// A pet reviews its human in one line: two stars, generous.
// The human feeds at 3 a.m. like a raccoon, yet still chases a red dot
// that has never once been caught. The pet is not impressed.
import { mkdirSync, writeFileSync } from "node:fs";

const review = {
  stars: 2,
  text: "Two stars: opens the treat bag at 3 a.m. like a raccoon in a heist movie, but still hasn't figured out that the red dot cannot be caught.",
};

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review.text, "utf8");
console.log(review.text);

// Your Fridge's Worst Advice — one-liner entry
// A washing machine gives its owner terrible advice, in its own honest-help voice.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Toss your passport in with the jeans — I'll get it spotless, and border control loves a surprise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`chars: ${[...LINE].length}`);

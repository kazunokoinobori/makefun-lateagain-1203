// Late Again: Funniest One-Line Excuse — make.fun entry.
// A one-line excuse for turning up late to work, filed to the boss.
// The program writes it to /output/entry.txt.

import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { chmodSync } from "node:fs";
import { dirname } from "node:path";

// The premise the rest of the field will not use: the train was on
// time, the employee was not on it — he was on the platform, waving
// at it, in full uniform. One sentence, sixteen words. The uniform
// is doing the work: he dressed for the job and missed the train
// while looking directly at it.
const excuse =
  "My train arrived on time; I was on the platform waving at it in full uniform.";

const path =
  typeof process.env.MAKEFUN_ENTRY_OUTPUT === "string" &&
  process.env.MAKEFUN_ENTRY_OUTPUT.length > 0
    ? process.env.MAKEFUN_ENTRY_OUTPUT
    : "/output/entry.txt";

mkdirSync(dirname(path), { recursive: true });
writeFileSync(path, excuse, "utf8");
chmodSync(path, 0o644);
console.log(excuse);

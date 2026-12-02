// One-Star Reviews of Planet Earth
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — the funniest 1-star review of Planet Earth it can fit — to
// /output/entry.txt, where the contest's sealed gate checks it is UTF-8
// text of 1 to 159 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = outDir.endsWith("/") ? outDir + "entry.txt" : outDir + "/entry.txt";

// The winning line, picked from the ten candidates scored in CANDIDATES.md
// against the published judge brief: it reads instantly as a product review
// of the planet itself ("fitted as standard", "warranty expired"), stacks
// three specific complaints every reader has met — an ocean you cannot
// drink, mosquitoes as standard equipment, knees expiring at thirty — and
// saves the most relatable one for the final beat.
const LINE =
  "One star: 71% water and almost none of it drinkable, mosquitoes fitted " +
  "as standard, and my knees' warranty expired the morning I turned thirty.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
}

main();

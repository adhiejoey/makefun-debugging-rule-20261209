// The One-Sentence Debugging Rule
// make.fun bounty: u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
// Writes a single debugging rule (one sentence, <= 200 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "Never trust a success you did not verify: after every call that returns green, check the side effect it promised — the quietest bug is the one that lies politely.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RULE, "utf8");

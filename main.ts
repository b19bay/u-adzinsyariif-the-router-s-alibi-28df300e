// The Router's Alibi — make.fun entry
// Writes one funny line to /output/entry.txt: the WiFi router's own
// excuse for dropping the connection at the worst possible moment.
// Angle: first-person router, flimsy and human — it dropped the match
// with the winning goal 3 seconds away because the microwave asked it
// to hold its beer, and it said yes. The router is not sorry —
// it is a people-pleaser with 11 bars of signal and no backbone.
// Concrete incident (the match), specific number (3 seconds), twist last, deadpan.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "The winning goal was 3 seconds away when I dropped the match — the microwave asked me to hold its beer, and I said yes.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);

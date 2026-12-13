// Your Fridge Light Saw Everything at 3 A.M.
// One deadpan line from the fridge light: concrete leftover, mumbled
// mid-bite excuse, who gets blamed at breakfast, and a final turn.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I saw the cold beef lasagna eaten by hand, heard 'just straightening the edges' mid-bite; Dad gets blamed at breakfast \u2014 Dad went vegetarian on Tuesday.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line length ${LINE.length} out of range`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`${LINE} (${LINE.length} chars)`);

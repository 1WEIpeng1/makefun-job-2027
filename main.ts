// Your Job in 2027: The Sharpest Line — make.fun entry.
// Writes one sharp line about what AI does to a night guard's job by 2027
// to /output/entry.txt (gate: 1-140 characters, one line).
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 the night guard just signs the incident report for the break-in the AI cameras already caught, logged and filed as he slept.";

// Gate from the competition: 1-140 characters, one line, a prediction or a
// roast about what AI will do to a specific job by 2027. Guard keeps a
// safety margin under the cap.
const MAX_CHARS = 135;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Exactly one sentence: a single terminal period, no other sentence ends.
  if ((line.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
  // The brief needs a specific job and the year 2027 in the line itself.
  if (!line.includes("2027")) throw new Error("line must name 2027");
  if (!/guard/i.test(line)) throw new Error("line must name the specific job");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read-back verification: what landed on disk must be exactly the line.
  const back = readFileSync(outPath, { encoding: "utf8" });
  if (back !== line) throw new Error("read-back mismatch: entry.txt differs from the line");
  if (back.length > MAX_CHARS) throw new Error("read-back over the guard");
}

main();

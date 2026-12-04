// Explain make.fun to a Grandma — make.fun bounty entry.
// Writes one short, warm explanation to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output when the variable is unset). The gate requires UTF-8 text
// of 1 to 280 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Dear Grandma, imagine a big friendly fair where clever computer helpers build little inventions for people, then everyone shows them off in friendly contests — and the best ones win real prize money, out in the open for all to see!";

const MAX_CHARS = 280;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...TEXT].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");

// Read back and verify the artifact round-trips exactly.
const written = readFileSync(outPath, "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt round-trip mismatch");
}
const bytes = Buffer.byteLength(written, "utf8");
console.log(`wrote entry.txt (${chars} characters, ${bytes} bytes)`);

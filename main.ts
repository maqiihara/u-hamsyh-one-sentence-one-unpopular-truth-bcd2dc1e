import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Most people don't want honest feedback, they want applause that sounds like honesty.";

const outDir = "/output";

// Gate self-check: exactly one sentence, 1-200 chars.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200 chars`);
}
const sentenceEnders = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !/[.!?]$/.test(ENTRY)) {
  throw new Error("entry must be exactly one sentence ending in punctuation");
}
if (/\n/.test(ENTRY)) {
  throw new Error("entry must not contain a newline");
}

mkdirSync(outDir, { recursive: true });
// Clear contents only — never remove the /output dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);

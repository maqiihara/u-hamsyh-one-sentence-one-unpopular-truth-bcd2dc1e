import { mkdirSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one unpopular truth.
const ENTRY =
  "Most people don't want honest feedback, they want applause that sounds like honesty.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function countSentences(text: string): number {
  const terminators = text.match(/[.!?]+(?=\s|$)/g);
  return terminators === null ? 0 : terminators.length;
}

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} is outside 1-200 chars`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must not contain a line break");
  }
  const sentences = countSentences(text);
  if (sentences !== 1) {
    throw new Error(`entry must be exactly one sentence, found ${sentences}`);
  }
}

// Prepare /output: create it if missing, clear its contents only.
// Never remove the /output directory itself.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  unlinkSync(join(OUTPUT_DIR, name));
}

validateEntry(ENTRY);
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

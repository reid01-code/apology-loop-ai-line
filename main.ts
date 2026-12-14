// Life with an AI assistant, in one line: the apology loop where
// both sides are too polite to finish anything, beautifully.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "My AI assistant now apologizes so politely for being wrong that I have started apologizing back, and we get nothing done, beautifully.";

const MAX_CHARS = 140;

function insist(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

// The 140-character cap is the whole game, so check it first.
insist(line.length >= 40, "too short to land");
insist(line.length <= MAX_CHARS, `over ${MAX_CHARS} chars: ${line.length}`);
insist(!/[\r\n]/.test(line), "must stay on one line");
insist(line.trim() === line, "no padded edges");
insist(!line.includes("  "), "no double spaces");
insist(line.endsWith("."), "end it like you mean it");

// Plain ASCII only, so it pastes cleanly into any chat box.
insist(/^[\x20-\x7e]+$/.test(line), "plain ASCII only");

// Specific beats generic: the apology loop is the joke, name both sides.
insist(line.includes("AI assistant"), "name the assistant");
insist(line.includes("apologizes"), "the assistant apologizes first");
insist(line.includes("apologizing back"), "and then the human joins in");
insist(line.endsWith("beautifully."), "land on the polite disaster");
insist(!line.includes("!"), "deadpan lands harder than shouting");

const outputDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
const payload = line + "\n";
writeFileSync(target, payload, "utf8");

const roundTrip = readFileSync(target, "utf8");
insist(roundTrip === payload, "entry.txt differs from the line");

process.stdout.write(payload);

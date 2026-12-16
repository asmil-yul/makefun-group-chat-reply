// The One Reply That Ends Any Group-Chat Argument.
// Brief: one message of 25 words or fewer, gate 280 characters;
// funnier, more relatable, more original wins. A mock-official
// ruling where replying itself becomes volunteering to host, cook
// and pay — so the argument ends because nobody dares type next.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const reply =
  "Official ruling: whoever sends the next message is volunteering to host, cook, and pay — court is now adjourned.";

function checkGate(text: string): void {
  const words = text.trim().split(/\s+/).length;
  if (words > 25 || text.length > 280 || text.includes("\n")) {
    throw new Error(`reply must be at most 25 words / 280 chars, got ${words} words / ${text.length} chars`);
  }
}
checkGate(reply);

// Tested from / with MAKEFUN_OUTPUT_DIR set: 18 words, 112 chars.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), reply + "\n", "utf8");
console.log(reply);

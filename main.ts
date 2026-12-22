// One text from an empty desk mug at 3 PM, for the make.fun bounty
// "Empty Mug, 3 PM: One Text, 160 Characters".
//
// The mug is texting, so the voice is lowercase and a little dramatic:
// it watched its owner sip plain air and nod as if that helped, it can
// see the kettle from the desk, and the 4 PM meeting is coming for
// both of them. One clean joke, told in 153 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "hey. 3 PM, bone-dry over here. you just sipped air and nodded like " +
  "it helped. the kettle is RIGHT there — refill me before the 4 PM " +
  "meeting eats us both.";

const MAX_CHARS = 160;

function validate(text: string): string {
  if (typeof text !== "string") {
    throw new Error("entry must be text");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.trim() === "") {
    throw new Error("entry must not be only whitespace");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 32 || code === 127) {
      throw new Error("entry must not contain control characters");
    }
  }
  if (text.includes("  ") || text.includes("\t")) {
    throw new Error("entry must not contain double spaces or tabs");
  }
  if (!text.includes("3 PM")) {
    throw new Error("entry must be a 3 PM text");
  }
  if (!/refill/i.test(text)) {
    throw new Error("entry must beg for a refill");
  }
  if (
    text.length >= 2 &&
    text[0] === text[text.length - 1] &&
    (text[0] === '"' || text[0] === "'")
  ) {
    throw new Error("entry must not be wrapped in quotation marks");
  }
  return text;
}

function main(): void {
  const line = validate(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // The trailing newline is only the file terminator; the entry itself
  // stays a single line with no title or explanation after it.
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf-8");
  console.log(line);
  console.log(`(${line.length} characters)`);
}

main();

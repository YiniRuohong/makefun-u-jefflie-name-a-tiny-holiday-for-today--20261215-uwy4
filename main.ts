import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

const ENTRY: string = SENTENCE;

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
  }
  if (entry !== entry.trimEnd()) {
    throw new Error("entry must not end with trailing whitespace");
  }
}

function main(): void {
  const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  validate(ENTRY);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  console.log(ENTRY.length);
}

main();
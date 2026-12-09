// Describe Your Cat in One Line — make.fun entry
// https://make.fun/c/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e
//
// The brief: one line, at most 200 characters, that describes my cat —
// looks, behaviour, crimes and all — specific enough that no other cat
// could wear it. One exact detail beats a generic line about cats being cute.
//
// The cat: Milo, an orange tabby. His signature moves are the 4 a.m.
// yowling concert performed standing on my chest, and the chair heist —
// the second I stand up, the chair is his. He pays no rent, shows no
// remorse, and somehow still acts like the landlord of the house.
//
// This program writes that one line to /output/entry.txt. It is fully
// deterministic: no network, no randomness, no input files, stdlib only.
// It never deletes /output (the grader mounts that folder); it only
// creates it if missing and overwrites entry.txt inside it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry line. One sentence, one line, well inside the 200-character gate.
// Verified locally: exactly 165 characters, one line, no trailing newline.
const LINE =
  "My orange tabby Milo holds a 4 a.m. yowling concert on my chest, then steals my chair the second I stand up — rent-free, remorseless, and somehow still the landlord.";

// Gate self-check: the scorer requires UTF-8 text of 1 to 200 characters,
// not only whitespace, and the brief requires exactly one line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Entry is ${LINE.length} characters; the gate allows 1-200.`);
}
if (/\n|\r/.test(LINE) || LINE.trim().length === 0) {
  throw new Error("Entry must be exactly one non-empty line.");
}

// Write the line with no trailing newline, so the file's character count
// is exactly the line's character count.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and re-check the gate on what was actually written,
// so a write failure or stray newline can never slip through silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("Written entry.txt does not match the entry line.");
}
if (written.length < 1 || written.length > 200) {
  throw new Error(`Written entry is ${written.length} characters; gate allows 1-200.`);
}

console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);

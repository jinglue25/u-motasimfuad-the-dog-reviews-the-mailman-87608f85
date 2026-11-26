import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "One star. Arrives daily, smells like other dogs, refuses to play chase, and my human FORBIDS me from tipping him with the good biting.";
const outputDirectory = new URL(
  `${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/`,
  import.meta.url,
);
const entryFile = new URL("entry.txt", outputDirectory);

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(entryFile, `${line}\n`, "utf8");

const characterCount = readFileSync(entryFile, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(
    `Competition gate failed: entry.txt must contain 1–200 trimmed characters; got ${characterCount}.`,
  );
}

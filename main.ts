// Office joke entry for u-pucuys-the-one-sentence-office-joke-off-58c79c87.
// The program writes exactly one original joke about office life as plain
// text to /output/entry.txt: one sentence, under 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: the "we are a family" line every office hears, turned back on
// itself — the favourite child is the office printer. Original, written
// for this entry.
const JOKE =
  "Our manager calls us a family, so I asked HR which one of us is the favourite child and why the printer gets a new cartridge before I get a raise.";

// Gate self-check (mirrors the sealed scorer): 1-199 chars, exactly one
// sentence, not blank. Fail loudly instead of writing an entry the judge
// would never see.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`joke is ${JOKE.length} chars, must be 1-199`);
}
const sentences = JOKE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error("joke must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${outDir}/entry.txt`);

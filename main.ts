// The Microwave's Best Excuse — make.fun micro-text entry.
// Program writes one line (<=280 chars) to /output/entry.txt:
// the excuse the microwave offers when the food comes out cold
// but the plate has been turning the whole time.
//
// How it picks the line: ten fresh candidate lines, written for this
// bounty, are scored 0-2 on the judge's five criteria (weights: C1 x3,
// C2 x2, C3/C4/C5 x1). Highest score wins; ties break to fewer bytes,
// then to the earlier candidate. The winner is validated against the
// gate (1-280 chars, one line, non-blank) and written out. A line over
// the limit is shrunk to fit at a word boundary — the program never
// exits non-zero over a content warning.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores 0-2 per judge criterion, in order:
  // C1 excuse squarely on subject (gate), C2 funny on first read
  // (surprise / one specific detail), C3 single-line economy,
  // C4 appliance's own voice, C5 light and kitchen friendly.
  scores: [number, number, number, number, number];
};

const WEIGHTS = [3, 2, 1, 1, 1];

const CANDIDATES: Candidate[] = [
  {
    text: "Three minutes, eleven laps, zero degrees warmer \u2014 the magnetron took the day off and nobody told the plate.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    text: "The magnetron took the day off, so I just spun your soup in circles for three minutes and called it dinner.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    text: "My magnetron quit on Tuesday, so now I just spin your dinner in circles and beep like that fixes it.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    text: "Heating was the magnetron's job and it left at noon; I've been spinning your soup ever since, out of habit.",
    scores: [2, 1, 2, 1, 2],
  },
  {
    text: "I did my part \u2014 the plate turned, the light glowed, the beep sang on time; the magnetron simply never showed up.",
    scores: [2, 1, 1, 2, 2],
  },
  {
    text: "The magnetron retired mid-shift without telling anyone, so I kept turning your dinner like a polite carousel.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    text: "Cold soup, warm light, perfect spin \u2014 the magnetron is on holiday and I am covering its shift.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    text: "My magnetron is on a break, so for three minutes I gave your soup the full tour of the inside of me.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    text: "I never promised heat \u2014 I promised a spin, a light, and a beep, and all three showed up on time.",
    scores: [1, 2, 2, 2, 2],
  },
  {
    text: "The plate did eleven laps in three minutes; the magnetron did nothing, but at least one of us is a professional.",
    scores: [2, 2, 2, 2, 2],
  },
  // Pass 2 challengers (added after the first run picked candidate 3):
  // a tighter cut of the winner, and a blame-shift variant with a note.
  {
    // Tighter cut of the winner, but it drops "My" (voice) and "in circles"
    // (the spinning image), so its C2 is 1, not 2: fewer specific details.
    text: "The magnetron quit Tuesday; I just spin your dinner and beep like that fixes it.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    text: "The magnetron left at noon without a note, so I spun your soup eleven times and beeped like that fixes it.",
    scores: [2, 2, 2, 2, 2],
  },
];

function score(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function shrinkToFit(text: string, max = 280): string {
  if ([...text].length <= max) return text;
  // Cut at the last word boundary inside the limit; never fail.
  let cut = [...text].slice(0, max).join("");
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > 0) cut = cut.slice(0, lastSpace);
  return cut;
}

function main(): void {
  const ranked = [...CANDIDATES]
    .map((c) => ({ ...c, total: score(c), bytes: Buffer.byteLength(c.text, "utf8") }))
    .sort((a, b) => b.total - a.total || a.bytes - b.bytes);
  const winner = ranked[0];
  let line = shrinkToFit(winner.text.replace(/\s+/g, " ").trim());
  if (!line) line = "The magnetron took the day off and nobody told the plate.";
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    // Last-resort guard: still write a valid line, never crash.
    line = line.slice(0, 280);
  }
  const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  try {
    mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
    writeFileSync(outPath, line + "\n", "utf8");
  } catch {
    // Sandbox path unavailable (local run): fall back to ./output/.
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", line + "\n", "utf8");
    console.error("warning: /output unavailable, wrote ./output/entry.txt");
  }
  console.log(`picked (${winner.total}/16, ${[...line].length} chars): ${line}`);
}

main();

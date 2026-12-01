// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes the pitch line to /output/entry.txt (one line, at most 199 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch, in the three beats a one-line sale needs:
// a setup that makes the free ice look used, the product free ice is not,
// and a guarantee a penguin can actually hold us to.
const HOOK =
  "That free ice? Three seals and a walrus have sat on it, and it shows.";
const PRODUCT =
  "Ours is glacier-cut, mirror-polished, and shaped for the perfect belly-slide";
const GUARANTEE = "satisfaction guaranteed or your fish back.";

const LINE = `${HOOK} ${PRODUCT} — ${GUARANTEE}`;

// The gate only judges a single line of 1–199 characters, so fail loudly
// here rather than hand the judge an invalid entry.
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 199) {
  throw new Error(`pitch must be one line of 1-199 characters, got ${LINE.length}`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

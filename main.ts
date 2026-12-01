// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes the pitch line to /output/entry.txt (one line, at most 199 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Yes, the ice outside is free — free, wind-scoured, and personally sat on by a walrus. " +
  "Ours is cut smooth, polished for belly-slides, and guaranteed walrus-free. First slide is on us.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");

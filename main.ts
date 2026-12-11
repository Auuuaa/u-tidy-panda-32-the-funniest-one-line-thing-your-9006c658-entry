// The funniest one-line thing a laptop says before dying:
// battery at 1%, screen flickering, fan screaming.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "1% left, fan screaming like a hairdryer in a hurricane, " +
  "hinge filed for divorce. Goodbye.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

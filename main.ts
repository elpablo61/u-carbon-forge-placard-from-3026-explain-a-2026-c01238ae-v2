import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Robot Vacuum, 2026: a cleaner that mapped homes by colliding with furniture, warned of a dying battery in a small voice, and was rescued from beneath sofas by the humans it was bought to replace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");

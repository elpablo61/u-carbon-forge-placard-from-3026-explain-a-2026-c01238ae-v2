import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Robot Vacuum, 2026: a disc-shaped cleaner that mapped homes by colliding with their furniture, returned to its dock, and was often rescued from beneath sofas by the humans it was bought to replace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");

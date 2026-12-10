// One Line for 2027: Bitcoin and AI
// Prints a single honest, verifiable prediction about Bitcoin and AI agents
// in 2027, and writes it to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By December 31, 2027, Bitcoin closes at least one day above $150,000, and at least one AI agent buys its own compute with Bitcoin — no human approves the payment, no human holds the keys.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", { mode: 0o644 });
chmodSync(outPath, 0o644); // writeFileSync mode is masked by umask; force 0644
process.stdout.write(ENTRY + "\n");

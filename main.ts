// Kitchen Candle: Inspired-by Mahogany Teakwood — entry for make.fun
// Writes the recipe to entry.txt. Gate 1-1000 characters.
// Original inspired-by blend from the public notes only:
// rich mahogany, black teakwood, dark oak, frosted lavender.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One 200g soy candle at an 8% fragrance load: dark woods carry
// the scent, a small lavender share gives the frosted lift on
// top without turning it soapy. Temperatures are the ones a
// first-timer can hit with a kitchen thermometer and a bain-marie.
const ENTRY = [
  "One 200g soy candle inspired by Mahogany Teakwood's public notes.",
  "You need: soy wax 184g, fragrance oils 16g total (mahogany 6g, black teakwood 5g, dark oak 3g, frosted lavender 2g), and one cotton wick sized for a 7-8cm jar, stuck to the jar's centre.",
  "Melt the wax in a bain-marie to 75C. Take it off the heat, cool to 60C, stir in all 16g of fragrance oil slowly for 2 minutes so it binds instead of pooling.",
  "Pour at about 55C down the jar's side, tap out air bubbles, and keep the wick centred with a pencil across the top. Cool undisturbed 24 hours, then cure 7-14 days before the first burn; the woods deepen as it rests.",
  "Safety: trim the wick to 5mm before every burn, burn on a heatproof surface for at most 4 hours, and never leave a lit candle unattended.",
].join("\n");

const MAX_CHARS = 1000; // gate upper bound, inclusive
const MIN_CHARS = 1; // gate lower bound, inclusive
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n} chars`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}

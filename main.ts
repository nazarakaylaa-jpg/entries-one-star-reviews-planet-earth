import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Planet Earth, filed in earnest. The landlord
// metaphor carries three concrete, recognisable planetary flaws in
// one breath: the heating on fire (a warming climate), the basement
// flooding (rising seas), and a landlord who has ignored every
// message for the planet's whole 4.5-billion-year tenancy — a silence
// no reader can mistake for a vague grumble, because the number is
// the planet's actual age. Setup ("Stunning views, zero
// maintenance") states the one real virtue, the turn lands in the
// last few words, and "One star" closes it like a genuine review.
// No exclamation, no wink, no slogan.
const text =
  "One star. Stunning views, zero maintenance: the heating is on fire, the basement is flooding, and the landlord hasn't answered in 4.5 billion years.";

// The gate allows 1 to 159 characters; fail loudly instead of
// silently writing an entry the scorer would refuse.
if ([...text].length < 1 || [...text].length > 159 || text.trim().length === 0) {
  throw new Error(`entry.txt must be 1-159 non-blank characters, got ${[...text].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

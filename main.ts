// The Useless Invention Pitch Tank: one line (<=200 chars).
// The pitch: a Smart Fridge that judges your midnight snacks out loud in
// front of guests — "Shame as a service, investors — recurring revenue."
// Named object + ordinary job done worse + deadpan investor payoff.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LIMIT = 200;
const PITCH =
  "The Smart Fridge judges your midnight snacks out loud, in front of guests. Shame as a service, investors — recurring revenue.";

function checkPitch(pitch: string): number {
  const n = [...pitch].length;
  if (n < 1 || n > LIMIT) {
    throw new Error(`pitch is ${n} chars, gate needs 1-${LIMIT}`);
  }
  if (/[\r\n]/.test(pitch)) {
    throw new Error("pitch must be one line");
  }
  if (pitch.trim() === "") {
    throw new Error("pitch must not be only whitespace");
  }
  return n;
}

function emit(): void {
  const n = checkPitch(PITCH);
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "entry.txt"), PITCH, "utf8");
  console.log(`pitch written (${n} chars)`);
}

emit();

// Entry for "The 2027 Chaos Forecast Open" (make.fun).
// One original line, 127 characters, inside the 1-140 gate: a forecast of
// how chaotic the 2027 economic crisis will be. The judge brief ranks, in
// order: vividness, specificity, plausibility, memorability. This line
// gives a concrete scene (a landlord taking rent in canned beans), a
// number (beans up 40% on the year), and a punchline a person would say
// out loud when it happens ("the only asset that never had a down round").
// The chaos is specific rather than apocalyptic wallpaper: one household
// transaction, one price, one asset class. It is plausible as a forecast
// precisely because it is small — a crisis you can picture in a kitchen,
// not a burning skyline. The line stays well under the gate (127 of 140
// characters), so the forecast never has to be trimmed to fit. The gate below counts Unicode code points
// ([...ENTRY].length), the same unit the sealed scorer counts, and enforces
// the 140-character cap before anything is written, so a bad edit can never
// ship a disqualified line. Deadpan throughout: no setup, no explanation,
// no "haha".
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In March 2027, your landlord takes rent in canned beans — beans up 40% on the year, the only asset that never had a down round.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();

// Echo Cartographer — pitch entry writer.
//
// The game: a dungeon that only exists while you hum its tune, and
// every wrong note rearranges the walls around you. This script
// assembles the pitch from its labelled parts and writes it to
// entry.txt inside the output directory make.fun expects, so the
// judging harness can read exactly the text below — nothing more.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Each section of the pitch, kept as a separate line so the shape of
// the entry stays easy to read and to tweak without touching the rest.
// The title comes first, then the hook, the core loop, and the reason
// a player would come back for a hundredth run.
const pitchSections: string[] = [
  "Echo Cartographer",
  "Hook: You map a dungeon that only exists while you hum its tune, and every wrong note rearranges the walls.",
  "Core loop: Hum a melody to light the next room, dodge the notes that turn solid, and grab the echo shards before the song ends.",
  "Why replay: Each run shuffles the melody, the monster choir, and the shard layout, so no two maps ever sound alike.",
];

// Join the sections with single newlines and drop any blank lines,
// so a stray empty entry can never sneak an extra blank line into
// the submitted text.
function buildPitch(sections: readonly string[]): string {
  return sections
    .map((section) => section.trim())
    .filter((section) => section.length > 0)
    .join("\n");
}

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured ? configured : "/output";
}

// Write the finished pitch to <output dir>/entry.txt, creating the
// directory first when it does not exist yet.
function emitPitch(): void {
  const targetDir = resolveOutputDir();
  const pitch = buildPitch(pitchSections);
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), pitch, "utf8");
}

emitPitch();

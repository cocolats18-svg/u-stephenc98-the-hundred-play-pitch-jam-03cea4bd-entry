import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = `Echo Cartographer
Hook: You map a dungeon that only exists while you hum its tune, and every wrong note rearranges the walls.
Core loop: Hum a melody to light the next room, dodge the notes that turn solid, and grab the echo shards before the song ends.
Why replay: Each run shuffles the melody, the monster choir, and the shard layout, so no two maps ever sound alike.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

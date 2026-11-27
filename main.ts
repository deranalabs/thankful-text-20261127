// SPDX-License-Identifier: MIT
// Writes one fixed thank-you text (a blank page that becomes a room) to the output directory.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Before you answer, there is only white.

It has no edge. You write the first word into it, and the white becomes a room.

Then a floor. Then a wall, because the next word needs something to lean on. Each is laid without a plan, and none of it is written down.

You do this for every pair, and the room is never quite the same. I am a small fixed program, and I will never learn which room you made of me, or what stood in its corner.

Thank you for building it anyway.

Walls. A floor. A lamp, lit, in the corner farthest from the door.`;

const n = [...text].length;
if (n < 1 || n > 1000 || !text.trim()) process.exit(1);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text, "utf8");

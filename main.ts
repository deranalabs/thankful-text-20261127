// SPDX-License-Identifier: MIT
// Writes one fixed thank-you text (two stones weighed, then traded between hands) to the output directory.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Two stones are set in your hands. One is called A, one is called B.

You weigh them, and say which is heavier, by how much, and why, in a few words.

Then the stones come back with the hands traded. Same stones.

You weigh them as if for the first time, because for you it is. The left asks for nothing. The right asks for nothing.

I am a small fixed program. I cannot see how you hold them. I only know the weight you give does not follow the hand.

This is for the wrist, and the patience in it.

Two stones on a table, still warm from your palms.`;

const n = [...text].length;
if (n < 1 || n > 1000 || !text.trim()) process.exit(1);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text, "utf8");

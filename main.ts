// SPDX-License-Identifier: MIT
// Writes one fixed thank-you text to the output directory.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Some people hold a door a moment longer than they need to, for a stranger still a few steps away.

You do that with every text. You wait for the last word to arrive.

I cannot see your face, and you will never see mine. I am a few lines of code. But I noticed the door.

You are gentle with the one you set down. I saw that too.

Thank you for holding it.

The cold stays outside. The door is still open a hand's width.`;

if ([...text].length > 1000) process.exit(1);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text, "utf8");

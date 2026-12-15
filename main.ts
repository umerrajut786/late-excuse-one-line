import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string = "Sorry, I left on time, but my keys staged a hide-and-seek championship in the one coat I never wear.";
const cap = 140;
if (entry.length > cap) throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);

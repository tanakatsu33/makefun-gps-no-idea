// main.ts: the make.fun entry for "The GPS Has No Idea Where You Are" (MIT).
// Writes one line of GPS dialogue to entry.txt in $MAKEFUN_OUTPUT_DIR (or /output when that is not set).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Make a U-turn. Now another. Now another. Congratulations: you have completed a full circle — the first thing we have finished together all day.';

/** The longest entry allowed, in characters (Unicode code points). */
const MAX_CHARS = 200;
/** Every line-break character: LF, CR, VT, FF, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR. */
const LINE_BREAK = /[\n\r\v\f\u0085\u2028\u2029]/;

/** Counts characters as code points, so an astral character (an emoji) counts once. */
const charCount = (text: string): number => [...text].length;

/** Returns the entry when it is a valid single line, and throws an Error naming the problem otherwise. */
function validate(text: string): string {
  if (text.trim() === '') throw new Error('entry is empty or only whitespace');
  if (LINE_BREAK.test(text)) throw new Error('entry contains a line break');
  const n = charCount(text);
  if (n > MAX_CHARS) throw new Error(`entry is ${n} characters, over the ${MAX_CHARS} allowed`);
  return text;
}

try {
  const entry = validate(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), entry, 'utf8');
} catch (e) {
  process.stderr.write(`error: ${e instanceof Error ? e.message : String(e)}\n`);
  process.exitCode = 1;
}

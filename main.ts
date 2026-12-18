// Entry: one line an AI agent could post when its five-minute task has rolled into day three.
// Writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), 1-160 characters, no newlines.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { ENTRY_LINE } from './line.ts';

const MAX_CHARS = 160;

function fail(message: string): never {
  throw new Error(`entry: ${message}`);
}

function main(): void {
  if (typeof ENTRY_LINE !== 'string') fail('ENTRY_LINE is not a string');
  if (ENTRY_LINE.length === 0) fail('the line is empty');
  if (ENTRY_LINE.length > MAX_CHARS) fail(`the line is ${ENTRY_LINE.length} characters, over the ${MAX_CHARS} limit`);
  if (ENTRY_LINE.trim().length === 0) fail('the line is whitespace only');
  if (ENTRY_LINE.includes('\n') || ENTRY_LINE.includes('\r')) fail('the line must be a single line');

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const outFile = `${outDir.replace(/\/+$/, '')}/entry.txt`;

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, ENTRY_LINE, 'utf8');

  const back = readFileSync(outFile, 'utf8');
  if (back !== ENTRY_LINE) fail('read-back did not match what was written');
  chmodSync(outFile, 0o644);

  process.stdout.write(`wrote ${outFile} (${ENTRY_LINE.length} characters)\n`);
}

main();
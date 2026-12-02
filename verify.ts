import { readFileSync } from 'node:fs';
import { entry } from './line.ts';

const text = readFileSync('/output/entry.txt', { encoding: 'utf8', flag: 'r' });

// Character count
const charCount = [...text].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`Character count ${charCount} out of bounds`);
}

// Word count
const words = text.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`Word count ${words.length} exceeds limit`);
}

// No newline or carriage return
if (text.includes('\n') || text.includes('\r')) {
  throw new Error('Text contains newline or carriage return');
}

// Not only whitespace
if (!text.trim()) {
  throw new Error('Text is only whitespace');
}

// Equal to imported entry
if (text !== entry) {
  throw new Error('Text does not match entry constant');
}

console.log(`Byte count: ${Buffer.byteLength(text, 'utf8')}, Char count: ${charCount}`);

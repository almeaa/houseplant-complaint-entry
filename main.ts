// This program writes the imported entry string to /output/entry.txt
import { promises as fs } from 'node:fs';
import { join } from 'node:path';
import { entry } from './line.ts';

async function run() {
  const outDir = '/output';
  await fs.mkdir(outDir, { recursive: true });
  const filePath = join(outDir, 'entry.txt');
  await fs.writeFile(filePath, entry, { encoding: 'utf8' });
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
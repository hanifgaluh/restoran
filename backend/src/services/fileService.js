import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDirectory = path.resolve(__dirname, '../data');

export async function readJson(filename) {
  const filePath = path.join(dataDirectory, filename);
  const file = await readFile(filePath, 'utf8');
  return JSON.parse(file);
}

export async function writeJson(filename, data) {
  const filePath = path.join(dataDirectory, filename);
  await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

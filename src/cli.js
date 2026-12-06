#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export function parseKeys(text) {
  const keys = new Set();
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const body = line.startsWith('export ') ? line.slice(7).trim() : line;
    const match = body.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=/);
    if (match) keys.add(match[1]);
  }
  return keys;
}
export function compareEnv(example, actual) {
  const expected = parseKeys(example), present = parseKeys(actual);
  return { missing: [...expected].filter(k => !present.has(k)).sort(), extra: [...present].filter(k => !expected.has(k)).sort() };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
const [examplePath, actualPath, ...args] = process.argv.slice(2);
if (args.includes('--help') || !examplePath || !actualPath) {
  console.log('Usage: envguard <.env.example> <.env>');
  process.exit(examplePath && actualPath ? 0 : 2);
}
try {
  const [example, actual] = await Promise.all([readFile(examplePath, 'utf8'), readFile(actualPath, 'utf8')]);
  const result = compareEnv(example, actual);
  for (const key of result.missing) console.log(`Missing key: ${key}`);
  for (const key of result.extra) console.log(`Extra key: ${key}`);
  if (!result.missing.length && !result.extra.length) console.log('Environment keys match. Values were not inspected or printed.');
  process.exit(result.missing.length ? 1 : 0);
} catch (error) { console.error(error.message); process.exit(2); }

}

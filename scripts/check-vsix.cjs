#!/usr/bin/env node
// Checks a packaged VSIX against the working tree it was made from. It reads the zip itself (central directory and raw inflate) so the
// check needs nothing beyond Node, and it fails closed: any extra, missing or different entry is an error.
//   node scripts/check-vsix.cjs <file.vsix>
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function readZip(buffer) {
  const end = buffer.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (end < 0) throw new Error('not a zip file: no end-of-central-directory record');
  const count = buffer.readUInt16LE(end + 10);
  let offset = buffer.readUInt32LE(end + 16);
  const entries = new Map();
  for (let i = 0; i < count; i++) {
    if (buffer.readUInt32LE(offset) !== 0x02014b50) throw new Error('corrupt central directory');
    const method = buffer.readUInt16LE(offset + 10);
    const compressed = buffer.readUInt32LE(offset + 20);
    const size = buffer.readUInt32LE(offset + 24);
    const nameLength = buffer.readUInt16LE(offset + 28);
    const extraLength = buffer.readUInt16LE(offset + 30);
    const commentLength = buffer.readUInt16LE(offset + 32);
    const local = buffer.readUInt32LE(offset + 42);
    const name = buffer.toString('utf8', offset + 46, offset + 46 + nameLength);
    const dataStart = local + 30 + buffer.readUInt16LE(local + 26) + buffer.readUInt16LE(local + 28);
    const raw = buffer.subarray(dataStart, dataStart + compressed);
    const data = method === 0 ? raw : method === 8 ? zlib.inflateRawSync(raw) : null;
    if (data === null) throw new Error(`unsupported compression method ${method} for ${name}`);
    if (data.length !== size) throw new Error(`size mismatch for ${name}`);
    entries.set(name, data);
    offset += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}

function main() {
  const file = process.argv[2];
  if (!file) throw new Error('usage: node scripts/check-vsix.cjs <file.vsix>');
  const root = path.resolve(__dirname, '..');
  const entries = readZip(fs.readFileSync(file));
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const compiled = fs.readdirSync(path.join(root, 'out')).filter((name) => name.endsWith('.js')).sort();
  const expected = new Map([
    ['[Content_Types].xml', null],
    ['extension.vsixmanifest', null],
    ['extension/package.json', fs.readFileSync(path.join(root, 'package.json'))],
    ['extension/readme.md', null], // vsce rewrites relative links in the README, so it is checked for its title below, not byte for byte
    ['extension/LICENSE.txt', fs.readFileSync(path.join(root, 'LICENSE'))],
    ...compiled.map((name) => [`extension/out/${name}`, fs.readFileSync(path.join(root, 'out', name))]),
  ]);
  const problems = [];
  for (const name of entries.keys()) if (!expected.has(name)) problems.push(`unexpected entry: ${name}`);
  for (const [name, bytes] of expected) {
    if (!entries.has(name)) problems.push(`missing entry: ${name}`);
    else if (bytes !== null && !entries.get(name).equals(bytes)) problems.push(`differs from the working tree: ${name}`);
  }
  const identity = (entries.get('extension.vsixmanifest') || Buffer.alloc(0)).toString('utf8');
  for (const [label, text] of [['Id', `Id="${manifest.name}"`], ['Publisher', `Publisher="${manifest.publisher}"`], ['Version', `Version="${manifest.version}"`]]) {
    if (!identity.includes(text)) problems.push(`vsixmanifest does not carry ${label} ${text}`);
  }
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8').split('\n')[0].replace('\r', '');
  if (entries.has('extension/readme.md') && !entries.get('extension/readme.md').toString('utf8').includes(readme)) problems.push('the packaged readme does not start from the README title');
  if (compiled.length !== 6) problems.push(`expected 6 compiled scripts in out/, found ${compiled.length}`);
  if ([...entries.keys()].some((name) => name.endsWith('.map') || name.startsWith('extension/src/') || name.startsWith('extension/test/'))) {
    problems.push('the archive holds a source map, source or test file');
  }
  if (problems.length) {
    for (const problem of problems) console.error('FAIL ' + problem);
    process.exit(1);
  }
  console.log(`${path.basename(file)}: ${entries.size} entries match the working tree (${manifest.name} ${manifest.version})`);
}

main();

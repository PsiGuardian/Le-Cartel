'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'theoremes/LIVRE-III-MANIFESTE.json'), 'utf8'));
if (manifest.entries.length !== 31 || new Set(manifest.entries.map(e => e.id)).size !== 31) throw new Error('Invalid Livre III manifest');
for (const e of manifest.entries) {
  for (const f of [e.proof, e.test, e.illustration]) {
    const bytes = fs.readFileSync(path.join(root, f.path));
    const hash = crypto.createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
    if (hash !== f.gitBlobSha1) throw new Error('Git blob mismatch: ' + f.path + ' (checkout exact versions, LF)');
  }
}
let passed = 0;
const failed = [];
for (const e of manifest.entries) {
  const result = spawnSync(process.execPath, [path.join(root, e.test.path)], { cwd: root, stdio: 'inherit' });
  if (result.status === 0 && !result.error) passed++;
  else { failed.push(e.id); console.error('FAILED', e.id, result.error || result.signal || result.status); }
}
console.log('Livre III: ' + passed + '/' + manifest.entries.length + ' scripts passed; 93 blob hashes checked.');
if (failed.length) { console.error('Failures:', failed.join(', ')); process.exitCode = 1; }

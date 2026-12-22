const fs = require('node:fs');
const path = require('node:path');

function loadPrivateRecords(projectRoot) {
  const file = path.join(projectRoot, 'server', 'private', 'records-data.json');
  const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!payload || !Array.isArray(payload.records)) throw new Error('Private records source is invalid.');
  return payload;
}

module.exports = { loadPrivateRecords };

const fs = require('fs');
const vm = require('vm');

const code = fs.readFileSync('src/records-id.js', 'utf8');
const ctx = { window: {} };
vm.runInNewContext(code, ctx, { filename: 'src/records-id.js' });
const recordsId = ctx.window.FUNCTIVO_RECORDS_ID;
console.log('Loaded records-id count:', recordsId ? Object.keys(recordsId).length : 'FAILED');

const arRe = /[\u0600-\u06FF]/;
let errors = 0;
for (const [id, rec] of Object.entries(recordsId || {})) {
  const checkStr = (val, path) => {
    if (typeof val === 'string') {
      if (arRe.test(val)) {
        console.error(`Arabic character found in records-id at ${id}.${path}: ${val}`);
        errors++;
      }
    } else if (Array.isArray(val)) {
      val.forEach((item, idx) => checkStr(item, `${path}[${idx}]`));
    } else if (val && typeof val === 'object') {
      for (const [k, v] of Object.entries(val)) {
        checkStr(v, `${path}.${k}`);
      }
    }
  };
  checkStr(rec, id);
}
console.log(`Total Arabic character errors found in records-id: ${errors}`);
if (errors > 0) process.exit(1);

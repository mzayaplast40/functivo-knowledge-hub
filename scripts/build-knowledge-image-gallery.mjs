import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(ROOT, 'server', 'private', 'records-data.json');
const outputPath = path.join(ROOT, 'docs', 'knowledge-image-gallery.html');
const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
if (!Array.isArray(source.records)) throw new Error('Private records source is missing a records array.');
const records = source.records.map(record => ({
  id: record.id,
  title: record.title,
  image: record.image,
  imageGallery: record.imageGallery,
  imageReference: record.imageReference?.url ? { url: record.imageReference.url } : undefined,
  userProvidedImage: Boolean(record.userProvidedImage),
  brandLogo: Boolean(record.brandLogo)
}));
const html = fs.readFileSync(outputPath, 'utf8');
const marker = '__FUNCTIVO_GALLERY_DATA__';
let output;
if (html.includes(marker)) output = html.replace(marker, JSON.stringify({ records }));
else if (/window\.FUNCTIVO_GALLERY_DATA = .*?;\n/.test(html)) output = html.replace(/window\.FUNCTIVO_GALLERY_DATA = .*?;\n/, `window.FUNCTIVO_GALLERY_DATA = ${JSON.stringify({ records })};\n`);
else throw new Error('Image gallery data slot is missing.');
fs.writeFileSync(outputPath, output, 'utf8');
console.log(`Local image audit gallery generated with ${records.length} records and image metadata only.`);

const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "assets/knowledge-image-responsive-manifest.json"), "utf8"));
const renderer = fs.readFileSync(path.join(root, "src/pages.js"), "utf8");
const variantsScript = fs.readFileSync(path.join(root, "src/image-variants.js"), "utf8");

assert.ok(Object.keys(manifest).length >= 10, "responsive manifest should cover the existing local knowledge photos and thumbnails");
let variantCount = 0;
for (const [source, entry] of Object.entries(manifest)) {
  assert.ok(fs.existsSync(path.join(root, source)), `responsive source must remain bundled: ${source}`);
  assert.ok(Number(entry.sourceWidth) > 0 && Number(entry.sourceHeight) > 0, `source dimensions must be recorded: ${source}`);
  assert.ok(Array.isArray(entry.variants) && entry.variants.length > 0, `at least one responsive size is required: ${source}`);
  for (const variant of entry.variants) {
    variantCount += 1;
    assert.ok(Number(variant.width) < Number(entry.sourceWidth), `responsive variants must never upscale: ${variant.path}`);
    assert.ok(fs.existsSync(path.join(root, variant.path)), `responsive variant must exist: ${variant.path}`);
  }
}
assert.ok(variantCount >= 40, "expected the responsive variants to cover high-resolution images and cards");
assert.match(renderer, /function responsiveImageAttributes\(/);
assert.match(renderer, /responsiveImageAttributes\(image\.assetPath/);
assert.match(renderer, /responsiveImageAttributes\(item\.assetPath/);
assert.match(renderer, /srcset=/);
assert.match(renderer, /sizes=/);
assert.match(variantsScript, /window\.FUNCTIVO_IMAGE_VARIANTS = Object\.freeze\(/);
for (const file of ["category.html", "topic.html", "record.html", "catalog.html", "search.html", "saved.html"]) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  assert.ok(html.indexOf("src/image-variants.js") < html.indexOf("src/pages.js"), `${file} must load the image map before pages.js`);
}
assert.ok(!Object.keys(manifest).some((file) => file.includes("hp-laserjet-pro-mfp-4100-series-official")), "official HP remote photo must not be copied or transformed without separate permission");
console.log(`PASS: ${Object.keys(manifest).length} local sources, ${variantCount} non-upscaled WebP variants, responsive srcset/sizes wiring, and no transformation of remote HP imagery.`);

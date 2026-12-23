import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "server/private/records-data.json");
const OUTPUT = path.join(ROOT, "public-record-links.json");
const source = JSON.parse(fs.readFileSync(SOURCE, "utf8"));
if (!Array.isArray(source.records) || source.records.length !== 515) throw new Error(`Expected 515 records; found ${source.records?.length ?? "invalid"}.`);
const published = source.records.filter((item) => item.contentStatus === "Published");
if (published.length !== 515) throw new Error(`Refusing link export: ${published.length}/515 records are Published.`);
const ids = new Set(published.map((item) => item.id));
const slugs = new Set();
const types = new Set(["definition", "company", "brand", "device", "product"]);
const records = published.map((item) => {
  const slug = String(item.slug || item.id).toLowerCase();
  if (!types.has(item.type)) throw new Error(`Unsupported record type: ${item.type} (${item.id}).`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) throw new Error(`Invalid or duplicate slug: ${slug}.`);
  slugs.add(slug);
  return {
    id: item.id,
    type: item.type,
    slug,
    title: item.title,
    titleEn: item.titleEn,
    category: item.category,
    href: `record.html?type=${encodeURIComponent(item.type)}&id=${encodeURIComponent(slug)}`,
    related: (item.relatedIds || []).filter((id) => ids.has(id)).map((id) => {
      const target = published.find((candidate) => candidate.id === id);
      return target ? { id: target.id, slug: String(target.slug || target.id).toLowerCase(), type: target.type } : null;
    }).filter(Boolean)
  };
});
const counts = records.reduce((acc, item) => ((acc[item.type] = (acc[item.type] || 0) + 1), acc), {});
const payload = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  project: "Functivo Knowledge Hub",
  recordCount: records.length,
  typeCounts: counts,
  hubOrigin: null,
  hubOriginStatus: "not-configured; links are relative until an approved Hub domain is supplied",
  routeTemplate: "record.html?type={type}&id={slug}",
  mainSiteLinks: {
    home: "https://functivo.com/ar",
    calculators: "https://functivo.com/ar#calculators",
    categories: "https://functivo.com/ar#categories",
    verification: "destination routes not live-verified in this build"
  },
  records
};
fs.writeFileSync(OUTPUT, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
console.log(`Public deep-link catalog generated: ${records.length}/515 records; unique slugs: ${slugs.size}.`);

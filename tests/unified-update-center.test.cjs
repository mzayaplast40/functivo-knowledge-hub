const test = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

function browserData(file, globalName) {
  const context = { window: {} };
  vm.runInNewContext(read(file), context, { filename: file });
  return context.window[globalName];
}

function makeStore(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
    values
  };
}

test("release-center watchlist follows software, OS and driver records locally and detects a changed snapshot", () => {
  const phase4 = browserData("src/phase4-data.js", "FUNCTIVO_PHASE4");
  const storage = makeStore();
  const context = { window: { FUNCTIVO_PHASE4: phase4 }, localStorage: storage, Date };
  vm.runInNewContext(read("src/release-center-watchlist.js"), context);
  const watch = context.window.FUNCTIVO_RELEASE_WATCHLIST;
  for (const [type, id] of [["software", phase4.software[0].id], ["os", phase4.operatingSystems[0].id], ["driver", phase4.drivers[0].id]]) {
    const added = watch.toggle(type, id);
    assert.equal(added.ok, true);
    assert.equal(added.watching, true);
    assert.equal(watch.isWatching(type, id), true);
  }
  assert.equal(watch.list().length, 3);
  const os = phase4.operatingSystems[0];
  const entry = watch.read().find(row => row.type === "os" && row.id === os.id);
  assert.equal(watch.status(entry), "current");
  os.build = `${os.build}-TEST-REVISION`;
  assert.equal(watch.status(entry), "updated");
  assert.equal(watch.markSeen("os", os.id), true);
  assert.equal(watch.status(watch.read().find(row => row.type === "os" && row.id === os.id)), "current");
  assert.equal(watch.toggle("invalid", "x").reason, "invalid_type");
  assert.equal(watch.toggle("driver", "missing-id").reason, "not_found");
  const watchedWindowsId = phase4.operatingSystems[0].id;
  const watchedWindowsEntry = watch.read().find(row => row.type === "os" && row.id === watchedWindowsId);
  phase4.operatingSystems.push({ ...phase4.operatingSystems[0], id: "windows-11-future-test", version: "Test-next", build: "99999", releaseDate: "2027-01-01" });
  assert.equal(watch.status(watchedWindowsEntry), "current", "a sibling OS release must not alter a separately followed release snapshot");
  assert.equal(watch.latestItem("os", watch.get("os", watchedWindowsId)).id, watchedWindowsId);
  const watchedDriverId = phase4.drivers[0].id;
  const watchedDriverEntry = watch.read().find(row => row.type === "driver" && row.id === watchedDriverId);
  phase4.drivers.push({ ...phase4.drivers[0], id: "epson-combo-different-package-test", driverName: "Different Combo Package", version: "99.0", releaseDate: "2027-02-01" });
  assert.equal(watch.status(watchedDriverEntry), "current", "a different package for the same device must not count as a new version");
  phase4.drivers.push({ ...phase4.drivers[0], id: "epson-printer-driver-next-test", version: "3.80.06", releaseDate: "2027-01-15" });
  assert.equal(watch.status(watchedDriverEntry), "updated");
  assert.equal(watch.latestItem("driver", watch.get("driver", watchedDriverId)).id, "epson-printer-driver-next-test");
  assert.equal(watch.remove("driver", phase4.drivers[0].id), true);
  assert.equal(watch.list().length, 2);
});

test("OS watchlist notices newly recorded OS update entries and exposes the applicable update", () => {
  const phase4 = browserData("src/phase4-data.js", "FUNCTIVO_PHASE4");
  const context = { window: { FUNCTIVO_PHASE4: phase4 } };
  vm.runInNewContext(read("src/os-updates-data.js"), context);
  const storage = makeStore();
  const watchContext = { window: { FUNCTIVO_PHASE4: phase4 }, localStorage: storage, Date };
  vm.runInNewContext(read("src/release-center-watchlist.js"), watchContext);
  const watch = watchContext.window.FUNCTIVO_RELEASE_WATCHLIST;
  const id = "windows-11-26h2";
  assert.equal(watch.toggle("os", id).ok, true);
  const entry = watch.read().find(row => row.type === "os" && row.id === id);
  const firstUpdate = watch.latestUpdate("os", watch.get("os", id));
  assert.ok(firstUpdate);
  assert.equal(firstUpdate.updateId, "KB5143899");
  assert.equal(watch.status(entry), "current");
  phase4.osUpdates.push({
    id: "windows-kb-sibling-test", updateId: "KB-SIBLING-ONLY", family: "Windows", publishedOn: "2026-12-18",
    osReleaseIds: ["windows-11-25h2"], status: "active"
  });
  assert.equal(watch.status(entry), "current", "an update for a sibling Windows release must not trigger this watch entry");
  assert.equal(watch.latestUpdate("os", watch.get("os", id)).updateId, "KB5143899");
  phase4.osUpdates.push({
    id: "windows-kb-test-next", updateId: "KB-TEST-NEXT", family: "Windows", publishedOn: "2026-12-19",
    osReleaseIds: [id], status: "active"
  });
  assert.equal(watch.status(entry), "updated");
  assert.equal(watch.latestUpdate("os", watch.get("os", id)).id, "windows-kb-test-next");
});

test("My Updates renders a watched OS release and only its explicitly applicable update", () => {
  const phase4 = browserData("src/phase4-data.js", "FUNCTIVO_PHASE4");
  const dataContext = { window: { FUNCTIVO_PHASE4: phase4 } };
  vm.runInNewContext(read("src/os-updates-data.js"), dataContext);
  const storage = makeStore();
  const watchContext = { window: { FUNCTIVO_PHASE4: phase4 }, localStorage: storage, Date };
  vm.runInNewContext(read("src/release-center-watchlist.js"), watchContext);
  const watch = watchContext.window.FUNCTIVO_RELEASE_WATCHLIST;
  watch.toggle("os", "windows-11-26h2");
  const rootElement = { innerHTML: "", querySelectorAll() { return []; } };
  const doc = { title: "", documentElement: { lang: "ar", dir: "rtl" }, getElementById(id) { return id === "myUpdatesContent" ? rootElement : null; }, querySelector() { return null; }, querySelectorAll() { return []; } };
  const context = { window: { FUNCTIVO_RELEASE_WATCHLIST: watch, FUNCTIVO_PHASE4: phase4, FUNCTIVO_I18N: {} }, document: doc, location: { search: "?lang=ar", href: "https://example.test/my-updates.html?lang=ar" }, localStorage: storage, URL, URLSearchParams, Date, Intl, console };
  vm.runInNewContext(read("src/my-updates.js"), context, { filename: "src/my-updates.js" });
  assert.match(rootElement.innerHTML, /Windows 11/);
  assert.match(rootElement.innerHTML, /KB5143899/);
  assert.match(rootElement.innerHTML, /os-updates\.html\?id=windows-kb5143899-2026-12/);
  assert.match(rootElement.innerHTML, /technical-update-center\.html\?type=os&id=windows-11-26h2/);
});

test("library cards route to Functivo detail pages before vendor pages", () => {
  const controller = read("src/phase4.js");
  assert.match(controller, /software-release-notes\.html\?id=/);
  assert.match(controller, /technical-update-center\.html\?type=driver&id=/);
  assert.match(controller, /technical-update-center\.html\?type=os&id=/);
  const cardFunctions = controller.slice(controller.indexOf("function renderSoftwareCard"), controller.indexOf("function filterBar"));
  assert.doesNotMatch(cardFunctions, /safeLink\(item\.officialUrl/);
  assert.match(cardFunctions, /text\("releaseNotes"\)/);
  const driverCard = controller.slice(controller.indexOf("function renderDriverCard"), controller.indexOf("function renderOsCard"));
  const osCard = controller.slice(controller.indexOf("function renderOsCard"), controller.indexOf("function filterBar"));
  assert.match(driverCard, /technical-update-center\.html\?type=driver&id=/);
  assert.match(osCard, /technical-update-center\.html\?type=os&id=/);
  assert.doesNotMatch(driverCard, /href="\$\{esc\(item\.officialUrl/);
  assert.doesNotMatch(osCard, /href="\$\{esc\(item\.officialUrl/);
  assert.match(cardFunctions, /مركز تحديثات|تفاصيل الإصدار|تفاصيل التعريف|Release & official download|Driver details & official download/);
  assert.match(read("src/my-updates.js"), /software-release-notes\.html\?type=software/);
  for (const page of ["software.html", "operating-systems.html", "drivers.html"]) {
    assert.match(read(page), /href="my-updates\.html"/);
  }
});

function renderTechnical({ type, id, lang = "ar", mutatePhase4 = null }) {
  const phase4 = browserData("src/phase4-data.js", "FUNCTIVO_PHASE4");
  if (typeof mutatePhase4 === "function") mutatePhase4(phase4);
  const storage = makeStore();
  const elements = new Map();
  const makeElement = id => ({
    id, _html: "", textContent: "", content: "", value: "", attributes: {}, listeners: {},
    set innerHTML(value) { this._html = value; for (const match of String(value).matchAll(/id="([^"]+)"/g)) if (!elements.has(match[1])) elements.set(match[1], makeElement(match[1])); },
    get innerHTML() { return this._html; },
    addEventListener(event, callback) { this.listeners[event] = callback; },
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return this.attributes[name]; }
  });
  const content = makeElement("technicalUpdateCenterContent"); elements.set(content.id, content);
  const robots = makeElement("robots"); robots.content = "noindex,follow";
  const document = {
    title: "", documentElement: { lang: "ar", dir: "rtl" },
    getElementById(key) { return elements.get(key) || null; },
    querySelector(selector) { return selector === 'meta[name="robots"]' ? robots : null; },
    querySelectorAll() { return []; }
  };
  const location = { search: `?type=${type}&id=${encodeURIComponent(id)}&lang=${lang}`, href: `https://example.test/technical-update-center.html?type=${type}&id=${encodeURIComponent(id)}&lang=${lang}` };
  const context = {
    window: { FUNCTIVO_PHASE4: phase4, FUNCTIVO_I18N: {}, alert() {} },
    document, location, localStorage: storage, URL, URLSearchParams, Intl, Date, console
  };
  vm.runInNewContext(read("src/release-center-watchlist.js"), context, { filename: "src/release-center-watchlist.js" });
  vm.runInNewContext(read("src/technical-update-center.js"), context, { filename: "src/technical-update-center.js" });
  return { html: content.innerHTML, robots, elements, context, phase4 };
}

test("OS detail page includes official download options, update references, sibling history and internal record links", () => {
  const view = renderTechnical({ type: "os", id: "windows-11-26h2" });
  assert.match(view.html, /الموقع الرسمي والتنزيل/);
  assert.match(view.html, /https:\/\/www\.microsoft\.com\/software-download\/windows11/);
  assert.match(view.html, /target="_blank" rel="noopener noreferrer"/);
  assert.match(view.html, /KB5143899/);
  assert.match(view.html, /windows-11-25h2/);
  assert.match(view.html, /href="technical-update-center\.html\?type=os&amp;id=/);
  assert.equal(view.robots.content, "index,follow");
  assert.match(view.html, /my-updates\.html/);
});

test("Ubuntu LTS and non-LTS snapshots appear together without inventing more releases", () => {
  const view = renderTechnical({ type: "os", id: "ubuntu-26-04-1-lts" });
  assert.match(view.html, /Ubuntu/);
  assert.match(view.html, /26\.10/);
  assert.match(view.html, /26\.04\.1 LTS/);
  assert.equal((view.html.match(/class="rn-release"/g) || []).length, 2);
});

test("driver history does not compare different package types as if they were versions", () => {
  const view = renderTechnical({ type: "driver", id: "epson-l3250-printer-driver-38005" });
  assert.match(view.html, /EcoTank L3250/);
  assert.match(view.html, /3\.80\.05/);
  assert.doesNotMatch(view.html, /RECORD COMPARISON/);
  assert.match(view.html, /download-center\.epson\.com/);
  assert.match(view.html, /سجلات ذات صلة/);
  assert.equal(view.robots.content, "index,follow");
});

test("driver versions of the same exact package type can be compared", () => {
  const view = renderTechnical({ type: "driver", id: "epson-l3250-printer-driver-38005", mutatePhase4(phase4) { phase4.drivers.push({ ...phase4.drivers[0], id: "epson-l3250-printer-driver-test-next", version: "3.80.06", releaseDate: "2026-12-01", sources: phase4.drivers[0].sources }); } });
  assert.match(view.html, /مقارنة السجلات/);
  assert.doesNotMatch(view.html, /RECORD COMPARISON/);
  assert.match(view.html, /3\.80\.06/);
});

test("vendor selectors stay noindex and never appear as fixed versioned packages", () => {
  const view = renderTechnical({ type: "driver", id: "intel-driver-support-assistant" });
  assert.match(view.html, /محدد الشركة الرسمي/);
  assert.match(view.html, /لم يُثبت رقم إصدار ثابت/);
  assert.doesNotMatch(view.html, /حزمة ذات إصدار محدد في السجل/);
  assert.equal(view.robots.content, "noindex,follow");
});

test("all vendor download actions stay on official HTTPS hosts and open separately", () => {
  const phase4 = browserData("src/phase4-data.js", "FUNCTIVO_PHASE4");
  for (const item of [...phase4.operatingSystems, ...phase4.drivers]) {
    assert.match(item.officialUrl, /^https:\/\//, `${item.id} must have HTTPS official URL`);
  }
  const page = read("src/technical-update-center.js");
  assert.match(page, /target="_blank" rel="noopener noreferrer"/);
  assert.match(page, /لا يستضيف Functivo ملفات EXE أو ISO أو تعريفات أو Firmware/);
});

console.log("PASS: unified update center internal-first navigation, official vendor links, local watchlist, OS/driver histories and versioned-selector publishing policy.");


function renderSoftwareNotesWithSeenVersion() {
  const phase4 = browserData("src/phase4-data.js", "FUNCTIVO_PHASE4");
  const notes = browserData("src/software-release-notes-data.js", "FUNCTIVO_SOFTWARE_RELEASE_NOTES");
  const i18n = browserData("src/i18n.js", "FUNCTIVO_I18N");
  const key = "functivo-release-center:watchlist-v1";
  const storage = makeStore({ [key]: JSON.stringify([{ type: "software", id: "7zip-26-06", seenVersion: "26.05 | 2026-10-21", addedAt: "2026-12-01T00:00:00Z", seenAt: null }]) });
  const elements = new Map();
  const makeElement = id => ({
    id, _html: "", textContent: "", content: "", value: "", hidden: false, attributes: {}, listeners: {},
    classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
    set innerHTML(value) { this._html = value; for (const match of String(value).matchAll(/id="([^"]+)"/g)) if (!elements.has(match[1])) elements.set(match[1], makeElement(match[1])); },
    get innerHTML() { return this._html; },
    addEventListener(event, callback) { this.listeners[event] = callback; },
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return this.attributes[name]; },
    dispatch(event, payload = {}) { this.listeners[event]?.({ target: this, ...payload }); }
  });
  const root = makeElement("softwareReleaseNotesContent"); elements.set(root.id, root);
  const meta = makeElement("description-meta"), canonical = makeElement("canonical-link");
  const doc = {
    title: "", documentElement: { lang: "ar", dir: "rtl" }, body: { classList: { toggle() {} } },
    getElementById(id) { return elements.get(id) || null; },
    querySelector(selector) { if (selector === 'meta[name="description"]') return meta; if (selector === 'link[rel="canonical"]') return canonical; return null; },
    querySelectorAll() { return []; }, addEventListener() {}
  };
  const context = {
    window: { FUNCTIVO_PHASE4: phase4, FUNCTIVO_SOFTWARE_RELEASE_NOTES: notes, FUNCTIVO_I18N: i18n, alert() {} },
    document: doc,
    location: { search: "?id=7zip-26-06&lang=ar", href: "https://example.test/software-release-notes.html?id=7zip-26-06&lang=ar" },
    localStorage: storage, history: { replaceState() {} }, URL, URLSearchParams, Intl, Date, console
  };
  vm.runInNewContext(read("src/release-center-watchlist.js"), context, { filename: "src/release-center-watchlist.js" });
  vm.runInNewContext(read("src/software-release-notes.js"), context, { filename: "src/software-release-notes.js" });
  return { root, elements, storage, context };
}

test("software release page automatically compares since last review and shows sourced plain-language explanations", () => {
  const view = renderSoftwareNotesWithSeenVersion();
  assert.match(view.root.innerHTML, /ماذا تغير منذ آخر مراجعة؟/);
  assert.match(view.root.innerHTML, /قارن منذ آخر مراجعة/);
  assert.match(view.elements.get("releaseTimeline").innerHTML, /شرح Functivo المبسط/);
  assert.match(view.elements.get("releaseTimeline").innerHTML, /لا تحدد الملاحظة وحدها مقدار التحسن/);
  assert.ok(view.elements.get("rnCompareResults").innerHTML.includes("26.05"));
  assert.ok(view.elements.get("rnCompareResults").innerHTML.includes("26.06"));
  assert.ok(view.elements.get("rnSinceReviewCompare"), "quick compare action should be available");
  assert.ok(view.elements.get("rnMarkSeen"), "a followed program should have a mark-reviewed action");
});


test("software detail keeps the official website and download inside Functivo and opens the vendor in a new tab", () => {
  const view = renderSoftwareNotesWithSeenVersion();
  assert.match(view.root.innerHTML, /الموقع الرسمي والتنزيل/);
  assert.match(view.root.innerHTML, /https:\/\/www\.7-zip\.org\/download\.html/);
  assert.match(view.root.innerHTML, /target="_blank" rel="noopener noreferrer"/);
  assert.match(view.root.innerHTML, /تظل صفحة Functivo مفتوحة هنا/);
});

test("release-note comparison and explainer fields are permitted by the release-note schema", () => {
  const schema = JSON.parse(read("docs/architecture/schemas/software-release-note.schema.json"));
  const section = schema.properties.sections.items.properties;
  assert.equal(section.explanationAr.type, "string");
  assert.equal(section.explanationEn.type, "string");
  const notes = browserData("src/software-release-notes-data.js", "FUNCTIVO_SOFTWARE_RELEASE_NOTES");
  const latest = notes.programs["7zip-26-06"].releases[0];
  assert.ok(latest.sections.some(row => row.explanationAr && row.explanationEn));
});

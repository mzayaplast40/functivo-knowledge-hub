/* Shared, browser-local watchlist for software, OS releases and device drivers. */
(() => {
  "use strict";
  const KEY = "functivo-release-center:watchlist-v1";
  const P4 = window.FUNCTIVO_PHASE4 || {};
  const groups = { software: P4.software || [], os: P4.operatingSystems || [], driver: P4.drivers || [] };
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(value) ? value.filter(x => x && ["software","os","driver"].includes(x.type) && typeof x.id === "string") : [];
    } catch { return []; }
  };
  const write = value => {
    try { localStorage.setItem(KEY, JSON.stringify(value)); return true; }
    catch { return false; }
  };
  const get = (type, id) => groups[type]?.find(x => x.id === id) || null;
  const normalizeOSName = value => String(value || "").replace(/\s+LTS$/i, "").trim().toLowerCase();
  const series = (type, item) => {
    if (!item) return [];
    // OS release snapshots are followed independently. Family-level grouping can
    // incorrectly expose a patch intended for a different build or Edition.
    if (type === "os") return [item];
    if (type === "driver") return groups.driver.filter(x => x.device === item.device && x.driverName === item.driverName);
    return [item];
  };
  const latestItem = (type, item) => series(type, item).slice().sort((a,b) => String(b.releaseDate || "").localeCompare(String(a.releaseDate || "")) || String(b.id).localeCompare(String(a.id)))[0] || item || null;
  const latestUpdate = (type, item) => {
    if (type !== "os" || !item) return null;
    const updates = P4.osUpdates || [];
    // OS updates are edition/build-scoped. Only count a record explicitly linked
    // to this exact release snapshot; never borrow a patch from a sibling release.
    return updates.filter(update => (update.osReleaseIds || []).includes(item.id))
      .slice().sort((a,b) => String(b.publishedOn || "").localeCompare(String(a.publishedOn || "")) || String(b.id).localeCompare(String(a.id)))[0] || null;
  };
  const currentVersion = (type, item) => {
    const latest = latestItem(type, item);
    if (!latest) return "";
    if (type === "os") { const update = latestUpdate(type, item); return [latest.version, latest.build, latest.releaseDate, update?.updateId, update?.publishedOn].filter(Boolean).join(" | "); }
    if (type === "driver") return [latest.version, latest.releaseDate, latest.fileSize].filter(Boolean).join(" | ");
    return [latest.version, latest.releaseDate].filter(Boolean).join(" | ");
  };
  const title = (type, item) => {
    const latest = latestItem(type, item);
    if (!latest) return "";
    return latest.title || latest.titleEn || latest.device || latest.id;
  };
  const isWatching = (type, id) => read().some(x => x.type === type && x.id === id);
  const toggle = (type, id) => {
    if (!groups[type]) return { ok:false, watching:false, reason:"invalid_type" };
    const item = get(type, id);
    if (!item) return { ok:false, watching:false, reason:"not_found" };
    const list = read();
    const index = list.findIndex(x => x.type === type && x.id === id);
    if (index >= 0) {
      list.splice(index, 1);
      return { ok:write(list), watching:false };
    }
    list.push({ type, id, seenVersion:currentVersion(type,item), addedAt:new Date().toISOString(), seenAt:null });
    return { ok:write(list), watching:true };
  };
  const remove = (type,id) => write(read().filter(x => !(x.type===type && x.id===id)));
  const markSeen = (type,id) => {
    const list=read(), entry=list.find(x=>x.type===type&&x.id===id), item=get(type,id);
    if(!entry||!item) return false;
    entry.seenVersion=currentVersion(type,item); entry.seenAt=new Date().toISOString();
    return write(list);
  };
  const status = entry => {
    const item=get(entry?.type,entry?.id);
    if(!item) return "missing";
    return currentVersion(entry.type,item)!==(entry.seenVersion||"") ? "updated" : "current";
  };
  const list = () => read().map(entry => {
    const item=get(entry.type,entry.id);
    return { ...entry, item, latestItem:latestItem(entry.type,item), currentVersion:currentVersion(entry.type,item), status:status(entry) };
  }).filter(entry=>entry.item);
  window.FUNCTIVO_RELEASE_WATCHLIST = Object.freeze({ key:KEY, read, list, get, title, series, latestItem, latestUpdate, currentVersion, isWatching, toggle, remove, markSeen, status });
})();

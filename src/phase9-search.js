/* Phase 09 — unified local search and discovery. No external service or user data transmission. */
(() => {
  "use strict";

  const DATA = window.FUNCTIVO_DATA || { categories: [] };
  const TAX = window.FUNCTIVO_TAXONOMY || { topics: [] };
  const RECORDS = (window.FUNCTIVO_RECORDS?.records || []).filter(record => window.FUNCTIVO_CONTENT_POLICY?.isPublicRecord(record) === true);
  const PHASE4 = window.FUNCTIVO_PHASE4 || { software: [], drivers: [], operatingSystems: [], osUpdates: [] };
  const DEVICES = window.FUNCTIVO_DEVICE_SECTIONS || [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const MAX_QUERY_LENGTH = 120;
  const CACHE_LIMIT = 160;
  const cache = new Map();
  const normalizedVocabulary = new Set();
  const RECORDS_ES = window.FUNCTIVO_RECORDS_ES?.byId || {};
  const TAX_ES = window.FUNCTIVO_TAXONOMY_ES?.byId || {};
  const RECORDS_FR = window.FUNCTIVO_RECORDS_FR?.byId || {};
  const TAX_FR = window.FUNCTIVO_TAXONOMY_FR?.byId || {};
  const RECORDS_DE = window.FUNCTIVO_RECORDS_DE?.byId || {};
  const TAX_DE = window.FUNCTIVO_TAXONOMY_DE?.byId || {};
  const RECORDS_IT = window.FUNCTIVO_RECORDS_IT?.byId || {};
  const TAX_IT = window.FUNCTIVO_TAXONOMY_IT?.byId || {};
  const RECORDS_PT = window.FUNCTIVO_RECORDS_PT?.byId || {};
  const TAX_PT = window.FUNCTIVO_TAXONOMY_PT?.byId || {};
  const RECORDS_RU = window.FUNCTIVO_RECORDS_RU?.byId || {};
  const TAX_RU = window.FUNCTIVO_TAXONOMY_RU?.byId || {};
  const RECORDS_ZH = window.FUNCTIVO_RECORDS_ZH?.byId || {};
  const TAX_ZH = window.FUNCTIVO_TAXONOMY_ZH?.byId || {};
  const RECORDS_JA = window.FUNCTIVO_RECORDS_JA?.byId || {};
  const TAX_JA = window.FUNCTIVO_TAXONOMY_JA?.byId || {};
  const RECORDS_KO = window.FUNCTIVO_RECORDS_KO?.byId || {};
  const TAX_KO = window.FUNCTIVO_TAXONOMY_KO?.byId || {};
  const RECORDS_HI = window.FUNCTIVO_RECORDS_HI?.byId || {};
  const TAX_HI = window.FUNCTIVO_TAXONOMY_HI?.byId || {};
  const RECORDS_BN = window.FUNCTIVO_RECORDS_BN?.byId || {};
  const TAX_BN = window.FUNCTIVO_TAXONOMY_BN?.byId || {};
  const RECORDS_TR = window.FUNCTIVO_RECORDS_TR?.byId || {};
  const TAX_TR = window.FUNCTIVO_TAXONOMY_TR?.byId || {};
  const RECORDS_ID = window.FUNCTIVO_RECORDS_ID?.byId || {};
  const TAX_ID = window.FUNCTIVO_TAXONOMY_ID?.byId || {};
  const RECORDS_UR = window.FUNCTIVO_RECORDS_UR?.byId || {};
  const TAX_UR = window.FUNCTIVO_TAXONOMY_UR?.byId || {};
  const language = () => document.documentElement.lang === "ur" ? "ur" : document.documentElement.lang === "id" ? "id" : document.documentElement.lang === "tr" ? "tr" : document.documentElement.lang === "bn" ? "bn" : document.documentElement.lang === "hi" ? "hi" : document.documentElement.lang === "ko" ? "ko" : document.documentElement.lang === "ja" ? "ja" : document.documentElement.lang === "zh" ? "zh" : (document.documentElement.lang === "ru" ? "ru" : (document.documentElement.lang === "pt" ? "pt" : (document.documentElement.lang === "it" ? "it" : (document.documentElement.lang === "de" ? "de" : (document.documentElement.lang === "fr" ? "fr" : (document.documentElement.lang === "es" ? "es" : (document.documentElement.lang === "en" ? "en" : "ar")))))));

  function normalize(value) {
    return String(value ?? "")
      .toLocaleLowerCase()
      .normalize("NFKD")
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[ـ]/g, "")
      .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
      .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
      .replace(/[^\p{L}\p{M}\p{N}\s._+-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function flatten(values) {
    const out = [];
    const visit = (value) => {
      if (value == null) return;
      if (typeof value === "string" || typeof value === "number") {
        const text = String(value).trim();
        if (text) out.push(text);
        return;
      }
      if (Array.isArray(value)) value.forEach(visit);
      else if (typeof value === "object") Object.values(value).forEach(visit);
    };
    visit(values);
    return out;
  }

  const hasArabicScript = (value) => /\p{Script=Arabic}/u.test(String(value ?? ""));
  function splitKeywords(values) {
    const unique = [...new Set(flatten(values))];
    return {
      arabic: unique.filter(hasArabicScript),
      common: unique.filter((value) => !hasArabicScript(value))
    };
  }

  const categoryById = new Map(DATA.categories.map((item) => [item.id, item]));
  const recordById = new Map(RECORDS.map((item) => [item.id, item]));
  const topicById = new Map((TAX.topics || []).map((item) => [item.id, item]));

  function routeFor(item) {
    if (item.kind === "category") return `category.html?id=${encodeURIComponent(item.id)}`;
    if (item.kind === "topic") return `topic.html?id=${encodeURIComponent(item.id)}`;
    if (item.kind === "record") return `record.html?type=${encodeURIComponent(item.type)}&id=${encodeURIComponent(item.slug || item.id)}`;
    if (item.kind === "deviceSection") return `devices.html#device-${encodeURIComponent(item.id)}`;
    if (item.kind === "osUpdate") return `os-updates.html?id=${encodeURIComponent(item.id)}`;
    return `${item.page}.html?id=${encodeURIComponent(item.id)}`;
  }

  function categoryFields(item) {
    const category = categoryById.get(item.category);
    return category ? [category.name, category.en, category.description, category.descriptionEn] : [];
  }

  function createIndex() {
    const items = [];
    for (const category of DATA.categories) {
      items.push({
        id: category.id, kind: "category", type: "category", category: category.id,
        titleAr: category.name, titleEn: category.en, titleEs: category.es || category.en, titleFr: category.fr || category.en, titleDe: category.de || category.en, titleIt: category.it || category.en, titlePt: category.pt || category.en, titleRu: category.ru || category.en, titleZh: category.zh || category.en, titleJa: category.ja || category.en, titleKo: category.ko || category.en, titleHi: category.hi || category.en, titleBn: category.bn || category.en, titleTr: category.tr || category.en, titleId: category.nameId || category.en, titleUr: category.nameUr || category.en,
        summaryAr: category.description, summaryEn: category.descriptionEn, summaryEs: category.descriptionEs || category.descriptionEn, summaryFr: category.descriptionFr || category.descriptionEn, summaryDe: category.descriptionDe || category.descriptionEn, summaryIt: category.descriptionIt || category.descriptionEn, summaryPt: category.descriptionPt || category.descriptionEn, summaryRu: category.descriptionRu || category.descriptionEn, summaryZh: category.descriptionZh || category.descriptionEn, summaryJa: category.descriptionJa || category.descriptionEn, summaryKo: category.descriptionKo || category.descriptionEn, summaryHi: category.descriptionHi || category.descriptionEn, summaryBn: category.descriptionBn || category.descriptionEn, summaryTr: category.descriptionTr || category.descriptionEn, summaryId: category.descriptionId || category.descriptionEn, summaryUr: category.descriptionUr || category.descriptionEn,
        bodyAr: [category.detail, category.sample, ...(category.topics || [])].join(" "),
        bodyEn: [category.detailEn, category.sampleEn, ...(category.topicsEn || [])].join(" "),
        bodyEs: [category.detailEs, category.sampleEs, ...(category.topicsEs || [])].join(" "),
        bodyFr: [category.detailFr, category.sampleFr, ...(category.topicsFr || [])].join(" "),
        bodyDe: [category.detailDe, category.sampleDe, ...(category.topicsDe || [])].join(" "),
        bodyIt: [category.detailIt, category.sampleIt, ...(category.topicsIt || [])].join(" "),
        bodyPt: [category.detailPt, category.samplePt, ...(category.topicsPt || [])].join(" "),
        bodyRu: [category.detailRu, category.sampleRu, ...(category.topicsRu || [])].join(" "),
        bodyZh: [category.detailZh, category.sampleZh, ...(category.topicsZh || [])].join(" "),
        bodyJa: [category.detailJa, category.sampleJa, ...(category.topicsJa || [])].join(" "),
        bodyKo: [category.detailKo, category.sampleKo, ...(category.topicsKo || [])].join(" "),
        bodyHi: [category.detailHi, category.sampleHi, ...(category.topicsHi || [])].join(" "),
        bodyBn: [category.detailBn, category.sampleBn, ...(category.topicsBn || [])].join(" "),
        bodyTr: [category.detailTr, category.sampleTr, ...(category.topicsTr || [])].join(" "),
        bodyId: [category.detailId, category.sampleId, ...(category.topicsId || [])].join(" "),
        bodyUr: [category.detailUr, category.sampleUr, ...(category.topicsUr || [])].join(" "),
        keywords: [...(category.topics || []), ...(category.topicsEn || []), ...(category.topicsEs || []), ...(category.topicsFr || []), ...(category.topicsDe || []), ...(category.topicsIt || []), ...(category.topicsPt || []), ...(category.topicsRu || []), ...(category.topicsZh || []), ...(category.topicsJa || []), ...(category.topicsKo || []), ...(category.topicsHi || []), ...(category.topicsBn || []), ...(category.topicsTr || []), ...(category.topicsId || []), ...(category.topicsUr || [])], tags: [...(category.topics || []), ...(category.topicsEn || [])],
        date: "", publisher: "", authors: [], icon: category.icon || "⌕"
      });
    }
    for (const topic of TAX.topics || []) {
      const esTopic = TAX_ES[topic.id];
      const frTopic = TAX_FR[topic.id];
      const deTopic = TAX_DE[topic.id];
      const itTopic = TAX_IT[topic.id];
      const ptTopic = TAX_PT[topic.id];
      const ruTopic = TAX_RU[topic.id];
      const zhTopic = TAX_ZH[topic.id];
      const jaTopic = TAX_JA[topic.id];
      const koTopic = TAX_KO[topic.id];
      const hiTopic = TAX_HI[topic.id];
      const bnTopic = TAX_BN[topic.id];
      const trTopic = TAX_TR[topic.id];
      const idTopic = TAX_ID[topic.id];
      const urTopic = TAX_UR[topic.id];
      items.push({
        id: topic.id, kind: "topic", type: topic.type, category: topic.category,
        titleAr: topic.title, titleEn: topic.titleEn,
        titleEs: esTopic?.title || esTopic?.titleEs || topic.titleEs || topic.titleEn,
        titleFr: frTopic?.title || topic.titleFr || topic.titleEn,
        titleDe: deTopic?.title || topic.titleDe || topic.titleEn,
        titleIt: itTopic?.title || topic.titleIt || topic.titleEn,
        titlePt: ptTopic?.title || topic.titlePt || topic.titleEn,
        titleRu: ruTopic?.title || topic.titleRu || topic.titleEn,
        titleZh: zhTopic?.title || topic.titleZh || topic.titleEn,
        titleJa: jaTopic?.title || topic.titleJa || topic.titleEn,
        titleKo: koTopic?.title || topic.titleKo || topic.titleEn,
        titleHi: hiTopic?.title || topic.titleHi || topic.titleEn,
        titleBn: bnTopic?.title || topic.titleBn || topic.titleEn,
        titleTr: trTopic?.title || topic.titleTr || topic.titleEn,
        titleId: idTopic?.title || topic.titleId || topic.titleEn,
        titleUr: urTopic?.title || topic.titleUr || topic.titleEn,
        summaryAr: topic.summary, summaryEn: topic.summaryEn,
        summaryEs: esTopic?.summary || esTopic?.summaryEs || topic.summaryEs || topic.summaryEn,
        summaryFr: frTopic?.summary || topic.summaryFr || topic.summaryEn,
        summaryDe: deTopic?.summary || topic.summaryDe || topic.summaryEn,
        summaryIt: itTopic?.summary || topic.summaryIt || topic.summaryEn,
        summaryPt: ptTopic?.summary || topic.summaryPt || topic.summaryEn,
        summaryRu: ruTopic?.summary || topic.summaryRu || topic.summaryEn,
        summaryZh: zhTopic?.summary || topic.summaryZh || topic.summaryEn,
        summaryJa: jaTopic?.summary || topic.summaryJa || topic.summaryEn,
        summaryKo: koTopic?.summary || topic.summaryKo || topic.summaryEn,
        summaryHi: hiTopic?.summary || topic.summaryHi || topic.summaryEn,
        summaryBn: bnTopic?.summary || topic.summaryBn || topic.summaryEn,
        summaryTr: trTopic?.summary || topic.summaryTr || topic.summaryEn,
        summaryId: idTopic?.summary || topic.summaryId || topic.summaryEn,
        summaryUr: urTopic?.summary || topic.summaryUr || topic.summaryEn,
        bodyAr: [topic.content, topic.group].join(" "), bodyEn: [topic.contentEn, topic.groupEn].join(" "),
        bodyEs: [esTopic?.content || esTopic?.contentEs || topic.contentEs, esTopic?.group || esTopic?.groupEs || topic.groupEs || topic.groupEn].join(" "),
        bodyFr: [frTopic?.content || topic.contentFr, frTopic?.group || topic.groupFr || topic.groupEn].join(" "),
        bodyDe: [deTopic?.content || topic.contentDe, deTopic?.group || topic.groupDe || topic.groupEn].join(" "),
        bodyIt: [itTopic?.content || topic.contentIt, itTopic?.group || topic.groupIt || topic.groupEn].join(" "),
        bodyPt: [ptTopic?.content || topic.contentPt, ptTopic?.group || topic.groupPt || topic.groupEn].join(" "),
        bodyRu: [ruTopic?.content || topic.contentRu, ruTopic?.group || topic.groupRu || topic.groupEn].join(" "),
        bodyZh: [zhTopic?.content || topic.contentZh, zhTopic?.group || topic.groupZh || topic.groupEn].join(" "),
        bodyJa: [jaTopic?.content || topic.contentJa, jaTopic?.group || topic.groupJa || topic.groupEn].join(" "),
        bodyKo: [koTopic?.content || topic.contentKo, koTopic?.group || topic.groupKo || topic.groupEn].join(" "),
        bodyHi: [hiTopic?.content || topic.contentHi, hiTopic?.group || topic.groupHi || topic.groupEn].join(" "),
        bodyBn: [bnTopic?.content || topic.contentBn, bnTopic?.group || topic.groupBn || topic.groupEn].join(" "),
        bodyTr: [trTopic?.content || topic.contentTr, trTopic?.group || topic.groupTr || topic.groupEn].join(" "),
        bodyId: [idTopic?.content || topic.contentId, idTopic?.group || topic.groupId || topic.groupEn].join(" "),
        bodyUr: [urTopic?.content || topic.contentUr, urTopic?.group || topic.groupUr || topic.groupEn].join(" "),
        keywords: [...(topic.keywords || []), ...(topic.tags || []), topic.group, topic.groupEn, esTopic?.group || topic.groupEs, frTopic?.group || topic.groupFr, deTopic?.group || topic.groupDe, itTopic?.group || topic.groupIt, ptTopic?.group || topic.groupPt, ruTopic?.group || topic.groupRu, zhTopic?.group || topic.groupZh, jaTopic?.group || topic.groupJa, koTopic?.group || topic.groupKo, hiTopic?.group || topic.groupHi, bnTopic?.group || topic.groupBn, trTopic?.group || topic.groupTr, idTopic?.group || topic.groupId, urTopic?.group || topic.groupUr], tags: topic.tags || [],
        date: "", publisher: "", authors: [], icon: categoryById.get(topic.category)?.icon || "⌕"
      });
    }
    for (const record of RECORDS) {
      const fieldsAr = flatten((record.fields || []).map((field) => [field.label, field.value]));
      const fieldsEn = flatten((record.fields || []).map((field) => [field.labelEn, field.valueEn]));
      const sectionsAr = flatten((record.sections || []).map((section) => [section.title, section.body]));
      const sectionsEn = flatten((record.sections || []).map((section) => [section.titleEn, section.bodyEn]));
      const domainFactsAr = flatten((record.domainProfile?.facts || []).map((fact) => [fact.label, fact.value]));
      const domainFactsEn = flatten((record.domainProfile?.facts || []).map((fact) => [fact.labelEn, fact.valueEn]));
      const domainMeta = flatten([record.domainProfile?.domain, record.domainProfile?.subdomain, record.domainProfile?.authority, record.domainProfile?.version]);
      const sourceNames = flatten((record.sources || []).map((source) => [source.title, source.publisher, source.usedFor]));
      const sourcePublishers = [...new Set((record.sources || []).map((source) => source.publisher).filter(Boolean))];
      const esRec = RECORDS_ES[record.id];
      const frRec = RECORDS_FR[record.id];
      const deRec = RECORDS_DE[record.id];
      const itRec = RECORDS_IT[record.id];
      const ptRec = RECORDS_PT[record.id];
      const ruRec = RECORDS_RU[record.id];
      const zhRec = RECORDS_ZH[record.id];
      const jaRec = RECORDS_JA[record.id];
      const koRec = RECORDS_KO[record.id];
      const hiRec = RECORDS_HI[record.id];
      const bnRec = RECORDS_BN[record.id];
      const trRec = RECORDS_TR[record.id];
      const idRec = RECORDS_ID[record.id];
      const urRec = RECORDS_UR[record.id];
      items.push({
        id: record.id, slug: record.slug || record.id, kind: "record", type: record.type, category: record.category,
        titleAr: record.title, titleEn: record.titleEn,
        titleEs: esRec?.title || record.titleEn,
        titleFr: frRec?.title || record.titleEn,
        titleDe: deRec?.title || record.titleEn,
        titleIt: itRec?.title || record.titleEn,
        titlePt: ptRec?.title || record.titleEn,
        titleRu: ruRec?.title || record.titleEn,
        titleZh: zhRec?.title || record.titleEn,
        titleJa: jaRec?.title || record.titleEn,
        titleKo: koRec?.title || record.titleEn,
        titleHi: hiRec?.title || record.titleEn,
        titleBn: bnRec?.title || record.titleEn,
        titleTr: trRec?.title || record.titleEn,
        titleId: idRec?.title || record.titleEn,
        titleUr: urRec?.title || record.titleEn,
        summaryAr: record.summary, summaryEn: record.summaryEn,
        summaryEs: esRec?.summary || record.summaryEn,
        summaryFr: frRec?.summary || record.summaryEn,
        summaryDe: deRec?.summary || record.summaryEn,
        summaryIt: itRec?.summary || record.summaryEn,
        summaryPt: ptRec?.summary || record.summaryEn,
        summaryRu: ruRec?.summary || record.summaryEn,
        summaryZh: zhRec?.summary || record.summaryEn,
        summaryJa: jaRec?.summary || record.summaryEn,
        summaryKo: koRec?.summary || record.summaryEn,
        summaryHi: hiRec?.summary || record.summaryEn,
        summaryBn: bnRec?.summary || record.summaryEn,
        summaryTr: trRec?.summary || record.summaryEn,
        summaryId: idRec?.summary || record.summaryEn,
        summaryUr: urRec?.summary || record.summaryEn,
        bodyAr: [record.description, ...sectionsAr, ...fieldsAr, ...domainFactsAr, record.domainProfile?.limitations?.ar].join(" "),
        bodyEn: [record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn, record.domainProfile?.scope, record.domainProfile?.limitations?.en].join(" "),
        bodyEs: [esRec?.description || esRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyFr: [frRec?.description || frRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyDe: [deRec?.description || deRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyIt: [itRec?.description || itRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyPt: [ptRec?.description || ptRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyRu: [ruRec?.description || ruRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyZh: [zhRec?.description || zhRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyJa: [jaRec?.description || jaRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyKo: [koRec?.description || koRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyHi: [hiRec?.description || hiRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyBn: [bnRec?.description || bnRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyTr: [trRec?.description || trRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyId: [idRec?.description || idRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        bodyUr: [urRec?.description || urRec?.summary || "", record.descriptionEn, ...sectionsEn, ...fieldsEn, ...domainFactsEn].join(" "),
        keywords: [...(record.aliases || []), ...(record.tags || []), ...sourceNames, ...domainMeta, ...domainFactsAr, ...domainFactsEn, record.primaryUrl], tags: record.tags || [],
        date: record.lastVerified || "", publisher: sourcePublishers.join(" · "), sourcePublishers,
        authors: flatten(record.authors || record.author || record.authorName), icon: record.icon || "⌕",
        imageCreator: record.image?.creator || ""
      });
    }
    const phaseItems = [
      ...(PHASE4.software || []).map((item) => ({ ...item, kind: "phase4", page: "software", type: "software", category: item.category || "software", keywords: [...(item.tags || []), item.publisher, item.publisherEn, item.version, item.model, item.modelNumber, item.partNumber, item.partNumbers, item.sku, item.mpn, item.productCode, item.hardwareId, item.hardwareIds, ...(item.platforms || []), ...(item.architectures || [])] })),
      ...(PHASE4.drivers || []).map((item) => ({ ...item, kind: "phase4", page: "drivers", type: "driver", category: item.category || "drivers", keywords: [...(item.tags || []), item.manufacturer, item.manufacturerEn, item.device, item.deviceEn, item.driverName, item.driverNameEn, item.version, item.model, item.modelNumber, item.partNumber, item.partNumbers, item.sku, item.mpn, item.productCode, item.hardwareId, item.hardwareIds, ...(item.operatingSystems || []), ...(item.architectures || [])] })),
      ...(PHASE4.operatingSystems || []).map((item) => ({ ...item, kind: "phase4", page: "operating-systems", type: "os", category: item.category || "operating-systems", keywords: [...(item.tags || []), item.family, item.familyEn, item.version, item.build, ...(item.architecture || [])] })),
      ...(PHASE4.osUpdates || []).map((item) => ({ ...item, kind: "osUpdate", page: "os-updates", type: "os-update", category: "operating-systems", keywords: [item.updateId, item.family, item.familyEn, item.updateType, item.classification, ...(item.affectedBuilds || []), ...(item.osReleaseIds || []), ...(item.tags || [])] }))
    ];
    for (const section of DEVICES) {
      items.push({
        id: section.id, kind: "deviceSection", type: "device", page: "devices", category: "devices",
        titleAr: section.title, titleEn: section.titleEn,
        titleEs: section.titleEs || section.titleEn, titleFr: section.titleFr || section.titleEn,
        titleDe: section.titleDe || section.titleEn, titleIt: section.titleIt || section.titleEn,
        titlePt: section.titlePt || section.titleEn, titleRu: section.titleRu || section.titleEn,
        titleZh: section.titleZh || section.titleEn, titleJa: section.titleJa || section.titleEn,
        titleKo: section.titleKo || section.titleEn,
        titleHi: section.titleHi || section.titleEn,
        titleBn: section.titleBn || section.titleEn,
        titleTr: section.titleTr || section.titleEn,
        titleId: section.titleId || section.titleEn,
        titleUr: section.titleUr || section.titleEn,
        summaryAr: section.summary, summaryEn: section.summaryEn,
        summaryEs: section.summaryEs || section.summaryEn, summaryFr: section.summaryFr || section.summaryEn,
        summaryDe: section.summaryDe || section.summaryEn, summaryIt: section.summaryIt || section.summaryEn,
        summaryPt: section.summaryPt || section.summaryEn, summaryRu: section.summaryRu || section.summaryEn,
        summaryZh: section.summaryZh || section.summaryEn, summaryJa: section.summaryJa || section.summaryEn,
        summaryKo: section.summaryKo || section.summaryEn,
        summaryHi: section.summaryHi || section.summaryEn,
        summaryBn: section.summaryBn || section.summaryEn,
        summaryTr: section.summaryTr || section.summaryEn,
        summaryId: section.summaryId || section.summaryEn,
        summaryUr: section.summaryUr || section.summaryEn,
        bodyAr: (section.categories || []).map((entry) => entry[0]).join(" "),
        bodyEn: (section.categories || []).map((entry) => entry[1]).join(" "),
        bodyEs: (section.categoriesEs || []).join(" "),
        bodyFr: (section.categoriesFr || []).join(" "),
        bodyDe: (section.categoriesDe || []).join(" "),
        bodyIt: (section.categoriesIt || []).join(" "),
        bodyPt: (section.categoriesPt || []).join(" "),
        bodyRu: (section.categoriesRu || []).join(" "),
        bodyZh: (section.categoriesZh || []).join(" "),
        bodyJa: (section.categoriesJa || []).join(" "),
        bodyKo: (section.categoriesKo || []).join(" "),
        bodyHi: (section.categoriesHi || []).join(" "),
        bodyBn: (section.categoriesBn || []).join(" "),
        bodyTr: (section.categoriesTr || []).join(" "),
        bodyId: (section.categoriesId || []).join(" "),
        bodyUr: (section.categoriesUr || []).join(" "),
        keywords: section.keywords || [], tags: (section.categories || []).flat(), date: "", publisher: "", authors: [], icon: section.icon || "▣"
      });
    }
    for (const item of phaseItems) {
      const sourceNames = flatten((item.sources || []).map((source) => [source.title, source.publisher, source.usedFor]));
      const sourcePublishers = [...new Set((item.sources || []).map((source) => source.publisher).filter(Boolean))];
      const phaseBodyAr = [item.notes, item.requirements, item.compatibility, item.device, item.driverName, item.manufacturer, item.family, item.license, ...(item.changes || []).map(change => change.text), ...(item.knownIssues || []).map(issue => issue.text)].filter(Boolean).join(" ");
      const phaseBodyEn = [item.notesEn, item.requirementsEn, item.compatibilityEn, item.deviceEn, item.driverNameEn, item.manufacturerEn, item.familyEn, item.licenseEn, ...(item.changes || []).map(change => change.textEn), ...(item.knownIssues || []).map(issue => issue.textEn)].filter(Boolean).join(" ");
      items.push({
        id: item.id, kind: item.kind || "phase4", page: item.page, type: item.type, category: item.category,
        titleAr: item.title, titleEn: item.titleEn,
        titleEs: item.titleEs, titleFr: item.titleFr, titleDe: item.titleDe, titleIt: item.titleIt, titlePt: item.titlePt, titleRu: item.titleRu, titleZh: item.titleZh, titleJa: item.titleJa, titleKo: item.titleKo, titleHi: item.titleHi, titleBn: item.titleBn, titleTr: item.titleTr, titleId: item.titleId, titleUr: item.titleUr,
        summaryAr: item.summary, summaryEn: item.summaryEn,
        summaryEs: item.summaryEs, summaryFr: item.summaryFr, summaryDe: item.summaryDe, summaryIt: item.summaryIt, summaryPt: item.summaryPt, summaryRu: item.summaryRu, summaryZh: item.summaryZh, summaryJa: item.summaryJa, summaryKo: item.summaryKo, summaryHi: item.summaryHi, summaryBn: item.summaryBn, summaryTr: item.summaryTr, summaryId: item.summaryId, summaryUr: item.summaryUr,
        bodyAr: phaseBodyAr, bodyEn: phaseBodyEn,
        keywords: [...(item.keywords || []), ...(item.tags || []), ...sourceNames, item.publisher, item.publisherEn, item.manufacturer, item.manufacturerEn, item.device, item.deviceEn, item.driverName, item.driverNameEn, item.version, item.build, ...(item.platforms || []), ...(item.architectures || []), ...(item.operatingSystems || [])],
        tags: item.tags || [], date: item.releaseDate || item.lastVerified || "",
        publisher: item.publisher || item.manufacturer || sourcePublishers.join(" · "),
        sourcePublishers, authors: flatten(item.authors || item.author || item.authorName),
        icon: item.type === "software" ? "APP" : item.type === "driver" ? "DRV" : item.type === "os-update" ? "UPD" : "OS"
      });
    }
    for (const item of items) {
      item.title = item.titleAr || item.titleEn || "";
      item.titleEn = item.titleEn || item.titleAr || "";
      item.titleEs = item.titleEs || item.titleEn || item.titleAr || "";
      item.titleFr = item.titleFr || item.titleEn || item.titleAr || "";
      item.titleDe = item.titleDe || item.titleEn || item.titleAr || "";
      item.titleIt = item.titleIt || item.titleEn || item.titleAr || "";
      item.titlePt = item.titlePt || item.titleEn || item.titleAr || "";
      item.titleRu = item.titleRu || item.titleEn || item.titleAr || "";
      item.titleZh = item.titleZh || item.titleEn || item.titleAr || "";
      item.titleJa = item.titleJa || item.titleEn || item.titleAr || "";
      item.titleKo = item.titleKo || item.titleEn || item.titleAr || "";
      item.titleHi = item.titleHi || item.titleEn || item.titleAr || "";
      item.titleBn = item.titleBn || item.titleEn || item.titleAr || "";
      item.titleTr = item.titleTr || item.titleEn || item.titleAr || "";
      item.titleId = item.titleId || item.titleEn || item.titleAr || "";
      item.titleUr = item.titleUr || item.titleEn || item.titleAr || "";
      item.summaryAr = item.summaryAr || "";
      item.summaryEn = item.summaryEn || "";
      item.summaryEs = item.summaryEs || item.summaryEn || "";
      item.summaryFr = item.summaryFr || item.summaryEn || "";
      item.summaryDe = item.summaryDe || item.summaryEn || "";
      item.summaryIt = item.summaryIt || item.summaryEn || "";
      item.summaryPt = item.summaryPt || item.summaryEn || "";
      item.summaryRu = item.summaryRu || item.summaryEn || "";
      item.summaryZh = item.summaryZh || item.summaryEn || "";
      item.summaryJa = item.summaryJa || item.summaryEn || "";
      item.summaryKo = item.summaryKo || item.summaryEn || "";
      item.summaryHi = item.summaryHi || item.summaryEn || "";
      item.summaryBn = item.summaryBn || item.summaryEn || "";
      item.summaryTr = item.summaryTr || item.summaryEn || "";
      item.summaryId = item.summaryId || item.summaryEn || "";
      item.summaryUr = item.summaryUr || item.summaryEn || "";
      item.titleNormAr = normalize(item.titleAr);
      item.titleNormEn = normalize(item.titleEn);
      item.titleNormEs = normalize(item.titleEs);
      item.titleNormFr = normalize(item.titleFr);
      item.titleNormDe = normalize(item.titleDe);
      item.titleNormIt = normalize(item.titleIt);
      item.titleNormPt = normalize(item.titlePt);
      item.titleNormRu = normalize(item.titleRu);
      item.titleNormZh = normalize(item.titleZh);
      item.titleNormJa = normalize(item.titleJa);
      item.titleNormKo = normalize(item.titleKo);
      item.titleNormHi = normalize(item.titleHi);
      item.titleNormBn = normalize(item.titleBn);
      item.titleNormTr = normalize(item.titleTr);
      item.titleNormId = normalize(item.titleId);
      item.titleNormUr = normalize(item.titleUr);
      const localizedKeywords = splitKeywords([...(item.keywords || []), ...(item.tags || [])]);
      const category = categoryById.get(item.category);
      const categoryKeywordsAr = [category?.name, category?.description, category?.detail, ...(category?.topics || [])];
      const categoryKeywordsEn = [category?.en, category?.descriptionEn, category?.detailEn, ...(category?.topicsEn || [])];
      const categoryKeywordsEs = [category?.es, category?.descriptionEs, category?.detailEs, ...(category?.topicsEs || [])];
      const categoryKeywordsFr = [category?.fr, category?.descriptionFr, category?.detailFr, ...(category?.topicsFr || [])];
      const categoryKeywordsDe = [category?.de, category?.descriptionDe, category?.detailDe, ...(category?.topicsDe || [])];
      const categoryKeywordsIt = [category?.it, category?.descriptionIt, category?.detailIt, ...(category?.topicsIt || [])];
      const categoryKeywordsPt = [category?.pt, category?.descriptionPt, category?.detailPt, ...(category?.topicsPt || [])];
      const categoryKeywordsRu = [category?.ru, category?.descriptionRu, category?.detailRu, ...(category?.topicsRu || [])];
      const categoryKeywordsZh = [category?.zh, category?.descriptionZh, category?.detailZh, ...(category?.topicsZh || [])];
      const categoryKeywordsJa = [category?.ja, category?.descriptionJa, category?.detailJa, ...(category?.topicsJa || [])];
      const categoryKeywordsKo = [category?.ko, category?.descriptionKo, category?.detailKo, ...(category?.topicsKo || [])];
      const categoryKeywordsHi = [category?.hi, category?.descriptionHi, category?.detailHi, ...(category?.topicsHi || [])];
      const categoryKeywordsBn = [category?.bn, category?.descriptionBn, category?.detailBn, ...(category?.topicsBn || [])];
      const categoryKeywordsTr = [category?.tr, category?.descriptionTr, category?.detailTr, ...(category?.topicsTr || [])];
      const categoryKeywordsId = [category?.nameId, category?.descriptionId, category?.detailId, ...(category?.topicsId || [])];
      const categoryKeywordsUr = [category?.nameUr, category?.descriptionUr, category?.detailUr, ...(category?.topicsUr || [])];
      const sharedKeywords = localizedKeywords.common;
      item.searchAr = normalize([
        item.titleAr, item.summaryAr, item.bodyAr, localizedKeywords.arabic,
        sharedKeywords, categoryKeywordsAr
      ].join(" "));
      item.searchEn = normalize([
        item.titleEn, item.summaryEn, item.bodyEn,
        sharedKeywords, categoryKeywordsEn
      ].join(" "));
      item.searchEs = normalize([
        item.titleEs, item.summaryEs, item.bodyEs || item.bodyEn,
        sharedKeywords, categoryKeywordsEs
      ].join(" "));
      item.searchFr = normalize([
        item.titleFr, item.summaryFr, item.bodyFr || item.bodyEn,
        sharedKeywords, categoryKeywordsFr
      ].join(" "));
      item.searchDe = normalize([
        item.titleDe, item.summaryDe, item.bodyDe || item.bodyEn,
        sharedKeywords, categoryKeywordsDe
      ].join(" "));
      item.searchIt = normalize([
        item.titleIt, item.summaryIt, item.bodyIt || item.bodyEn,
        sharedKeywords, categoryKeywordsIt
      ].join(" "));
      item.searchPt = normalize([
        item.titlePt, item.summaryPt, item.bodyPt || item.bodyEn,
        sharedKeywords, categoryKeywordsPt
      ].join(" "));
      item.searchRu = normalize([
        item.titleRu, item.summaryRu, item.bodyRu || item.bodyEn,
        sharedKeywords, categoryKeywordsRu
      ].join(" "));
      item.searchZh = normalize([
        item.titleZh, item.summaryZh, item.bodyZh || item.bodyEn,
        sharedKeywords, categoryKeywordsZh
      ].join(" "));
      item.searchJa = normalize([
        item.titleJa, item.summaryJa, item.bodyJa || item.bodyEn,
        sharedKeywords, categoryKeywordsJa
      ].join(" "));
      item.searchKo = normalize([
        item.titleKo, item.summaryKo, item.bodyKo || item.bodyEn,
        sharedKeywords, categoryKeywordsKo
      ].join(" "));
      item.searchHi = normalize([
        item.titleHi, item.summaryHi, item.bodyHi || item.bodyEn,
        sharedKeywords, categoryKeywordsHi
      ].join(" "));
      item.searchBn = normalize([
        item.titleBn, item.summaryBn, item.bodyBn || item.bodyEn,
        sharedKeywords, categoryKeywordsBn
      ].join(" "));
      item.searchTr = normalize([
        item.titleTr, item.summaryTr, item.bodyTr || item.bodyEn,
        sharedKeywords, categoryKeywordsTr
      ].join(" "));
      item.searchId = normalize([
        item.titleId, item.summaryId, item.bodyId || item.bodyEn,
        sharedKeywords, categoryKeywordsId
      ].join(" "));
      item.searchUr = normalize([
        item.titleUr, item.summaryUr, item.bodyUr || item.bodyEn, localizedKeywords.arabic,
        sharedKeywords, categoryKeywordsUr
      ].join(" "));
      item.tokensAr = [...new Set(item.searchAr.split(" ").filter((word) => word.length >= 2))];
      item.tokensEn = [...new Set(item.searchEn.split(" ").filter((word) => word.length >= 2))];
      item.tokensEs = [...new Set(item.searchEs.split(" ").filter((word) => word.length >= 2))];
      item.tokensFr = [...new Set(item.searchFr.split(" ").filter((word) => word.length >= 2))];
      item.tokensDe = [...new Set(item.searchDe.split(" ").filter((word) => word.length >= 2))];
      item.tokensIt = [...new Set(item.searchIt.split(" ").filter((word) => word.length >= 2))];
      item.tokensPt = [...new Set(item.searchPt.split(" ").filter((word) => word.length >= 2))];
      item.tokensRu = [...new Set(item.searchRu.split(" ").filter((word) => word.length >= 2))];
      const zhRawTokens = item.searchZh.split(" ").filter((word) => word.length >= 2);
      const zhBigrams = [];
      for (const word of zhRawTokens) {
        if (/[\u4e00-\u9fff]/.test(word) && word.length > 2) {
          for (let i = 0; i < word.length - 1; i += 1) zhBigrams.push(word.slice(i, i + 2));
        }
      }
      item.tokensZh = [...new Set([...zhRawTokens, ...zhBigrams])];
      const jaRawTokens = item.searchJa.split(" ").filter((word) => word.length >= 2);
      const jaBigrams = [];
      for (const word of jaRawTokens) {
        if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(word) && word.length > 2) {
          for (let i = 0; i < word.length - 1; i += 1) jaBigrams.push(word.slice(i, i + 2));
        }
      }
      item.tokensJa = [...new Set([...jaRawTokens, ...jaBigrams])];
      const koRawTokens = item.searchKo.split(" ").filter((word) => word.length >= 2);
      const koBigrams = [];
      for (const word of koRawTokens) {
        if (/[\uac00-\ud7af]/.test(word) && word.length > 2) {
          for (let i = 0; i < word.length - 1; i += 1) koBigrams.push(word.slice(i, i + 2));
        }
      }
      item.tokensKo = [...new Set([...koRawTokens, ...koBigrams])];
      item.tokensHi = [...new Set(item.searchHi.split(" ").filter((word) => word.length >= 2))];
      item.tokensBn = [...new Set(item.searchBn.split(" ").filter((word) => word.length >= 2))];
      item.tokensTr = [...new Set(item.searchTr.split(" ").filter((word) => word.length >= 2))];
      item.tokensId = [...new Set(item.searchId.split(" ").filter((word) => word.length >= 2))];
      item.tokensUr = [...new Set(item.searchUr.split(" ").filter((word) => word.length >= 2))];
      item.tokens = [...new Set([...item.tokensAr, ...item.tokensEn, ...item.tokensEs, ...item.tokensFr, ...item.tokensDe, ...item.tokensIt, ...item.tokensPt, ...item.tokensRu, ...item.tokensZh, ...item.tokensJa, ...item.tokensKo, ...item.tokensHi, ...item.tokensBn, ...item.tokensTr, ...item.tokensId, ...item.tokensUr])];
      item.href = routeFor(item);
      item.availableLanguages = [
        item.titleAr && item.summaryAr ? "ar" : "",
        item.titleEn && item.summaryEn ? "en" : "",
        item.titleEs && item.summaryEs ? "es" : "",
        item.titleFr && item.summaryFr ? "fr" : "",
        item.titleDe && item.summaryDe ? "de" : "",
        item.titleIt && item.summaryIt ? "it" : "",
        item.titlePt && item.summaryPt ? "pt" : "",
        item.titleRu && item.summaryRu ? "ru" : "",
        item.titleZh && item.summaryZh ? "zh" : "",
        item.titleJa && item.summaryJa ? "ja" : "",
        item.titleKo && item.summaryKo ? "ko" : "",
        item.titleHi && item.summaryHi ? "hi" : "",
        item.titleBn && item.summaryBn ? "bn" : "",
        item.titleTr && item.summaryTr ? "tr" : "",
        item.titleId && item.summaryId ? "id" : "",
        item.titleUr && item.summaryUr ? "ur" : ""
      ].filter(Boolean);
      if (item.date) item.timestamp = Date.parse(`${item.date}T00:00:00Z`) || 0;
      else item.timestamp = 0;
      for (const word of item.tokens) normalizedVocabulary.add(word);
    }
    return items;
  }

  const INDEX = createIndex();
  const SYNONYMS = new Map();
  function addSynonyms(words) {
    for (const word of words) {
      const key = normalize(word);
      const values = words.map(normalize).filter((value) => value && value !== key);
      SYNONYMS.set(key, values);
    }
  }
  [
    ["حاسب", "كمبيوتر", "computer", "pc", "computadora", "ordenador", "ordinateur", "computador", "компьютер", "пк", "计算机", "电脑", "コンピュータ", "パソコン", "컴퓨터", "कंप्यूटर", "কম্পিউটার", "bilgisayar", "komputer", "کمپیوٹر", "حاسوب"],
    ["حاسوب", "كمبيوتر", "computer", "pc", "computadora", "ordenador", "ordinateur", "computador", "компьютер", "пк", "计算机", "电脑", "コンピュータ", "パソコン", "컴퓨터", "कंप्यूटर", "কম্পিউটার", "bilgisayar", "komputer", "کمپیوٹر", "حاسوب"],
    ["لابتوب", "محمول", "laptop", "notebook", "portatil", "portable", "ноутбук", "笔记本电脑", "ノートPC", "ノートパソコン", "노트북", "लैपटॉप", "ল্যাপটপ", "dizüstü", "dizüstü bilgisayar", "laptop", "لیپ ٹاپ"],
    ["طابعة", "printer", "طابعه", "impresora", "imprimante", "stampante", "impressora", "принтер", "打印机", "プリンタ", "プリンター", "프린터", "प्रिंटर", "প্রিন্টার", "yazıcı", "pencetak", "پرنٹر"],
    ["ذكاء اصطناعي", "artificial intelligence", "ai", "inteligencia artificial", "intelligence artificielle", "intelligenza artificiale", "inteligencia artificial", "ia", "искусственный интеллект", "ии", "人工智能", "人工知能", "인공지능", "कृत्रिम बुद्धिमत्ता", "কৃত্রিম বুদ্ধিমত্তা", "yapay zeka", "yz", "kecerdasan buatan", "مصنوعی ذہانت"],
    ["ويندوز", "windows", "виндовс", "윈도우", "विंडोज़", "উইন্ডোজ", "ونڈوز"],
    ["شبكة", "network", "شبكات", "red", "redes", "reseau", "reseaux", "rete", "reti", "rede", "redes", "сеть", "сети", "网络", "ネットワーク", "네트워크", "नेटवर्क", "নেটওয়ার্ক", "ağ", "ag", "jaringan", "نیٹ ورک"],
    ["موبايل", "هاتف", "smartphone", "phone", "telefono", "movil", "telephone", "telemovel", "смартфон", "телефон", "智能手机", "手机", "スマートフォン", "スマホ", "스마트폰", "स्मार्टफ़ोन", "फ़ोन", "স্মার্টফোন", "ফোন", "akıllı telefon", "telefon", "ponsel", "telepon", "اسمارٹ فون", "فون"],
    ["تطبيق", "app", "application", "aplicacion", "applicazione", "aplicacao", "приложение", "应用", "应用程序", "アプリ", "アプリケーション", "애플리케이션", "앱", "ऐप", "एप्लिकेशन", "অ্যাপ", "অ্যাপ্লিকেশন", "uygulama", "aplikasi", "ایپ", "ایپلیکیشن"],
    ["تعريف", "driver", "device driver", "controlador", "pilote", "драйвер", "驱动程序", "驱动", "ドライバ", "ドライバー", "드라이버", "ड्राइवर", "ড্রাইভার", "sürücü", "pengemudi", "ڈرائیور"],
    ["شركة", "company", "corporation", "empresa", "entreprise", "azienda", "компания", "корпорация", "公司", "企业", "企業", "会社", "기업", "회사", "कंपनी", "কোম্পানি", "প্রতিষ্ঠান", "şirket", "kuruluş", "perusahaan", "کمپنی"],
    ["برنامج", "software", "application", "programa", "logiciel", "программа", "по", "软件", "ソフトウェア", "ソフト", "소프트웨어", "프로그램", "सॉफ्टवेयर", "সফটওয়্যার", "yazılım", "perangkat lunak", "سافٹ ویئر"]
  ].forEach(addSynonyms);

  function levenshteinWithinOne(left, right) {
    if (left === right) return true;
    if (Math.abs(left.length - right.length) > 1 || Math.min(left.length, right.length) < 4) return false;
    let i = 0, j = 0, edits = 0;
    while (i < left.length && j < right.length) {
      if (left[i] === right[j]) { i += 1; j += 1; continue; }
      edits += 1;
      if (edits > 1) return false;
      if (left.length > right.length) i += 1;
      else if (right.length > left.length) j += 1;
      else { i += 1; j += 1; }
    }
    if (i < left.length || j < right.length) edits += 1;
    return edits <= 1;
  }

  function expandTerms(query) {
    // Split Arabic conjunction واو when users attach it directly to Latin model names/acronyms (e.g. وSSD).
    const words = normalize(query).replace(/(^|\s)و(?=[a-z0-9])/g, "$1").split(" ").filter(Boolean);
    const phraseAlternatives = SYNONYMS.get(normalize(query)) || [];
    const expanded = words.map((word) => ({ word, alternatives: [...(SYNONYMS.get(word) || []), ...phraseAlternatives] }));
    return { words, expanded };
  }

  function scoreEntry(item, query, options = {}) {
    const { words, expanded } = expandTerms(query);
    if (!words.length) return 0;
    const lang = options.language === "ur" ? "ur" : options.language === "id" ? "id" : options.language === "tr" ? "tr" : options.language === "bn" ? "bn" : options.language === "hi" ? "hi" : options.language === "ko" ? "ko" : options.language === "ja" ? "ja" : options.language === "zh" ? "zh" : (options.language === "ru" ? "ru" : (options.language === "pt" ? "pt" : (options.language === "it" ? "it" : (options.language === "de" ? "de" : (options.language === "fr" ? "fr" : (options.language === "es" ? "es" : (options.language === "en" ? "en" : "ar")))))));
    const searchLanguage = ["en", "ar", "es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id", "ur"].includes(options.languageFilter) ? options.languageFilter : lang;
    const title = searchLanguage === "ur" ? item.titleNormUr : searchLanguage === "id" ? item.titleNormId : searchLanguage === "tr" ? item.titleNormTr : searchLanguage === "bn" ? item.titleNormBn : searchLanguage === "hi" ? item.titleNormHi : searchLanguage === "ko" ? item.titleNormKo : searchLanguage === "ja" ? item.titleNormJa : searchLanguage === "zh" ? item.titleNormZh : (searchLanguage === "ru" ? item.titleNormRu : (searchLanguage === "pt" ? item.titleNormPt : (searchLanguage === "it" ? item.titleNormIt : (searchLanguage === "de" ? item.titleNormDe : (searchLanguage === "fr" ? item.titleNormFr : (searchLanguage === "es" ? item.titleNormEs : (searchLanguage === "en" ? item.titleNormEn : item.titleNormAr)))))));
    const summary = normalize(searchLanguage === "ur" ? item.summaryUr : searchLanguage === "id" ? item.summaryId : searchLanguage === "tr" ? item.summaryTr : searchLanguage === "bn" ? item.summaryBn : searchLanguage === "hi" ? item.summaryHi : searchLanguage === "ko" ? item.summaryKo : searchLanguage === "ja" ? item.summaryJa : searchLanguage === "zh" ? item.summaryZh : (searchLanguage === "ru" ? item.summaryRu : (searchLanguage === "pt" ? item.summaryPt : (searchLanguage === "it" ? item.summaryIt : (searchLanguage === "de" ? item.summaryDe : (searchLanguage === "fr" ? item.summaryFr : (searchLanguage === "es" ? item.summaryEs : (searchLanguage === "en" ? item.summaryEn : item.summaryAr))))))));
    const body = normalize(searchLanguage === "ur" ? (item.bodyUr || item.bodyEn) : searchLanguage === "id" ? (item.bodyId || item.bodyEn) : searchLanguage === "tr" ? (item.bodyTr || item.bodyEn) : searchLanguage === "bn" ? (item.bodyBn || item.bodyEn) : searchLanguage === "hi" ? (item.bodyHi || item.bodyEn) : searchLanguage === "ko" ? (item.bodyKo || item.bodyEn) : searchLanguage === "ja" ? (item.bodyJa || item.bodyEn) : searchLanguage === "zh" ? (item.bodyZh || item.bodyEn) : (searchLanguage === "ru" ? (item.bodyRu || item.bodyEn) : (searchLanguage === "pt" ? (item.bodyPt || item.bodyEn) : (searchLanguage === "it" ? (item.bodyIt || item.bodyEn) : (searchLanguage === "de" ? (item.bodyDe || item.bodyEn) : (searchLanguage === "fr" ? (item.bodyFr || item.bodyEn) : (searchLanguage === "es" ? (item.bodyEs || item.bodyEn) : (searchLanguage === "en" ? item.bodyEn : item.bodyAr))))))));
    const all = searchLanguage === "ur" ? item.searchUr : searchLanguage === "id" ? item.searchId : searchLanguage === "tr" ? item.searchTr : searchLanguage === "bn" ? item.searchBn : searchLanguage === "hi" ? item.searchHi : searchLanguage === "ko" ? item.searchKo : searchLanguage === "ja" ? item.searchJa : searchLanguage === "zh" ? item.searchZh : (searchLanguage === "ru" ? item.searchRu : (searchLanguage === "pt" ? item.searchPt : (searchLanguage === "it" ? item.searchIt : (searchLanguage === "de" ? item.searchDe : (searchLanguage === "fr" ? item.searchFr : (searchLanguage === "es" ? item.searchEs : (searchLanguage === "en" ? item.searchEn : item.searchAr)))))));
    const availableTokens = searchLanguage === "ur" ? item.tokensUr : searchLanguage === "id" ? item.tokensId : searchLanguage === "tr" ? item.tokensTr : searchLanguage === "bn" ? item.tokensBn : searchLanguage === "hi" ? item.tokensHi : searchLanguage === "ko" ? item.tokensKo : searchLanguage === "ja" ? item.tokensJa : searchLanguage === "zh" ? item.tokensZh : (searchLanguage === "ru" ? item.tokensRu : (searchLanguage === "pt" ? item.tokensPt : (searchLanguage === "it" ? item.tokensIt : (searchLanguage === "de" ? item.tokensDe : (searchLanguage === "fr" ? item.tokensFr : (searchLanguage === "es" ? item.tokensEs : (searchLanguage === "en" ? item.tokensEn : item.tokensAr)))))));
    let score = 0;
    let matchedCount = 0;
    for (const part of expanded) {
      const candidates = [part.word, ...part.alternatives];
      let best = 0;
      for (const term of candidates) {
        if (title === term) best = Math.max(best, 120);
        else if (title.startsWith(term)) best = Math.max(best, 85);
        else if (title.includes(term)) best = Math.max(best, 72);
        else if (availableTokens.some((token) => token.startsWith(term))) best = Math.max(best, 52);
        else if (all.includes(term)) best = Math.max(best, 35);
        else if (summary.includes(term)) best = Math.max(best, 24);
        else if (body.includes(term)) best = Math.max(best, 12);
      }
      if (!best && part.word.length >= 4) {
        const near = availableTokens.some((token) => levenshteinWithinOne(part.word, token));
        if (near) best = 8;
      }
      if (!best) return 0;
      matchedCount += 1;
      score += best;
    }
    if (words.length > 1 && title.includes(normalize(query))) score += 35;
    if (item.kind === "record" || item.kind === "phase4") score += 2;
    return score + matchedCount;
  }

  function search(query, options = {}) {
    const safeQuery = String(query ?? "").slice(0, MAX_QUERY_LENGTH).trim();
    const lang = options.language === "ur" ? "ur" : options.language === "id" ? "id" : options.language === "tr" ? "tr" : options.language === "bn" ? "bn" : options.language === "hi" ? "hi" : options.language === "ko" ? "ko" : options.language === "ja" ? "ja" : options.language === "zh" ? "zh" : (options.language === "ru" ? "ru" : (options.language === "pt" ? "pt" : (options.language === "it" ? "it" : (options.language === "de" ? "de" : (options.language === "fr" ? "fr" : (options.language === "es" ? "es" : (options.language === "en" ? "en" : "ar")))))));
    const key = JSON.stringify({ q: normalize(safeQuery), lang, languageFilter: options.languageFilter || "all", category: options.category || "all", type: options.type || "all", date: options.date || "all", publisher: options.publisher || "all", sort: options.sort || "relevance", limit: options.limit || 1000 });
    if (cache.has(key)) return cache.get(key).slice();
    let results = INDEX.filter((item) => {
      if (options.category && options.category !== "all" && item.category !== options.category) return false;
      if (options.type && options.type !== "all" && item.type !== options.type && item.kind !== options.type) return false;
      if (options.languageFilter && options.languageFilter !== "all" && !item.availableLanguages.includes(options.languageFilter)) return false;
      if (options.publisher && options.publisher !== "all" && ![item.publisher, ...(item.sourcePublishers || [])].includes(options.publisher)) return false;
      if (options.date && options.date !== "all") {
        if (!item.timestamp) return false;
        const ageDays = (Date.now() - item.timestamp) / 86400000;
        if (options.date === "dated") return true;
        if (ageDays < 0) return false;
        if (options.date === "90d" && ageDays > 90) return false;
        if (options.date === "365d" && ageDays > 365) return false;
        if (options.date === "older" && ageDays <= 365) return false;
      }
      return true;
    }).map((item) => ({
      ...item,
      displayTitle: lang === "ur" ? item.titleUr : lang === "id" ? item.titleId : lang === "tr" ? item.titleTr : lang === "bn" ? item.titleBn : lang === "hi" ? item.titleHi : lang === "ko" ? item.titleKo : lang === "ja" ? item.titleJa : lang === "zh" ? item.titleZh : (lang === "ru" ? item.titleRu : (lang === "pt" ? item.titlePt : (lang === "it" ? item.titleIt : (lang === "de" ? item.titleDe : (lang === "fr" ? item.titleFr : (lang === "es" ? item.titleEs : (lang === "en" ? item.titleEn : item.titleAr))))))),
      displaySummary: lang === "ur" ? item.summaryUr : lang === "id" ? item.summaryId : lang === "tr" ? item.summaryTr : lang === "bn" ? item.summaryBn : lang === "hi" ? item.summaryHi : lang === "ko" ? item.summaryKo : lang === "ja" ? item.summaryJa : lang === "zh" ? item.summaryZh : (lang === "ru" ? item.summaryRu : (lang === "pt" ? item.summaryPt : (lang === "it" ? item.summaryIt : (lang === "de" ? item.summaryDe : (lang === "fr" ? item.summaryFr : (lang === "es" ? item.summaryEs : (lang === "en" ? item.summaryEn : item.summaryAr))))))),
      score: safeQuery ? scoreEntry(item, safeQuery, { language: lang, languageFilter: options.languageFilter }) : 0
    })).filter((item) => !safeQuery || item.score > 0);
    const sort = options.sort || "relevance";
    if (sort === "az") results.sort((a, b) => a.displayTitle.localeCompare(b.displayTitle, lang));
    else if (sort === "za") results.sort((a, b) => b.displayTitle.localeCompare(a.displayTitle, lang));
    else if (sort === "newest") results.sort((a, b) => b.timestamp - a.timestamp || b.score - a.score || a.displayTitle.localeCompare(b.displayTitle, lang));
    else results.sort((a, b) => b.score - a.score || b.timestamp - a.timestamp || a.displayTitle.localeCompare(b.displayTitle, lang));
    const result = results.slice(0, Math.max(1, Math.min(Number(options.limit) || 1000, INDEX.length)));
    cache.set(key, result);
    if (cache.size > CACHE_LIMIT) cache.delete(cache.keys().next().value);
    return result.slice();
  }

  function suggestCorrection(query) {
    const words = normalize(query).split(" ").filter((word) => word.length >= 4);
    if (!words.length) return "";
    const corrected = words.map((word) => {
      if ([...INDEX].some((item) => item.tokens.includes(word))) return word;
      let closest = "", shortest = 2;
      for (const candidate of normalizedVocabulary) {
        if (Math.abs(candidate.length - word.length) > 1) continue;
        if (levenshteinWithinOne(word, candidate)) {
          const distance = word.length === candidate.length ? 1 : 1;
          if (distance < shortest) { closest = candidate; shortest = distance; }
        }
      }
      return closest || word;
    });
    if (corrected.every((word, index) => word === words[index])) return "";
    return corrected.join(" ");
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function highlight(value, query) {
    const original = String(value ?? "");
    const terms = [...new Set(String(query || "").trim().split(/\s+/).filter((term) => term.length >= 2))].sort((a, b) => b.length - a.length);
    if (!terms.length) return escapeHtml(original);
    const pattern = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    try {
      const regex = new RegExp(`(${pattern})`, "giu");
      return original.split(regex).map((part, index) => index % 2 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)).join("");
    } catch { return escapeHtml(original); }
  }

  window.FUNCTIVO_SEARCH = Object.freeze({
    version: 9,
    index: INDEX,
    normalize,
    search,
    suggestCorrection,
    highlight,
    get count() { return INDEX.length; }
  });

  function injectGlobalSearch() {
    const actions = $(".header-actions");
    if (!actions || $("#phase9SearchTrigger")) return;
    const fallbackSearch = $("#fkhHeaderSearch");
    if (fallbackSearch) fallbackSearch.remove();
    const pick = (ar, en, es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr, id, ur) => (language() === "ur" ? (ur ?? en) : language() === "id" ? (id ?? en) : language() === "tr" ? (tr ?? en) : language() === "bn" ? (bn ?? en) : language() === "hi" ? (hi ?? en) : language() === "ko" ? (ko ?? en) : language() === "ja" ? (ja ?? en) : language() === "zh" ? (zh ?? en) : language() === "ru" ? (ru ?? en) : language() === "pt" ? (pt ?? en) : language() === "it" ? (it ?? en) : language() === "de" ? (de ?? en) : language() === "fr" ? (fr ?? es ?? en) : language() === "es" ? es : language() === "en" ? en : ar);
    const isMacPlatform = (() => {
      try {
        const p = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "";
        return /(Mac|iPhone|iPad|iPod)/i.test(p);
      } catch { return false; }
    })();
    const kbdLabel = isMacPlatform ? "⌘K" : "Ctrl K";
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.id = "phase9SearchTrigger";
    trigger.className = "phase9-search-trigger icon-button fkh-hdr-search";
    trigger.setAttribute("aria-label", pick("فتح البحث (Ctrl أو Command + K)", "Open search (Ctrl or Command + K)", "Abrir búsqueda (Ctrl o Command + K)", "Ouvrir la recherche (Ctrl ou Command + K)", "Suche öffnen (Strg oder Command + K)", "Apri ricerca (Ctrl o Command + K)", "Abrir pesquisa (Ctrl ou Command + K)", "Открыть поиск (Ctrl или Command + K)", "打开搜索（Ctrl 或 Command + K）", "検索を開く（Ctrl または Command + K）", "검색 열기 (Ctrl 또는 Command + K)", "खोज खोलें (Ctrl या Command + K)", "অনুসন্ধান খুলুন (Ctrl বা Command + K)", "Aramayı aç (Ctrl veya Command + K)", "Buka pencarian (Ctrl atau Command + K)", "تلاش کھولیں (Ctrl یا Command + K)"));
    trigger.title = pick(`بحث · ${kbdLabel}`, `Search · ${kbdLabel}`, `Buscar · ${kbdLabel}`, `Rechercher · ${kbdLabel}`, `Suchen · ${isMacPlatform ? "⌘K" : "Strg K"}`, `Cerca · ${kbdLabel}`, `Pesquisar · ${kbdLabel}`, `Поиск · ${kbdLabel}`, `搜索 · ${kbdLabel}`, `検索 · ${kbdLabel}`, `검색 · ${kbdLabel}`, `खोज · ${kbdLabel}`, `অনুসন্ধান · ${kbdLabel}`, `Ara · ${kbdLabel}`, `Cari · ${kbdLabel}`, `تلاش · ${kbdLabel}`);
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-expanded", "false");
    trigger.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.5 4.5"></path></svg><kbd class="fkh-hdr-kbd" dir="ltr">${kbdLabel}</kbd>`;
    const lang = $(".language-menu-wrap", actions);
    if (lang) lang.before(trigger); else actions.prepend(trigger);

    const overlay = document.createElement("div");
    overlay.className = "phase9-search-overlay";
    overlay.id = "phase9SearchOverlay";
    overlay.hidden = true;
    overlay.innerHTML = `
      <section class="phase9-search-dialog" role="dialog" aria-modal="true" aria-labelledby="phase9SearchTitle">
        <div class="phase9-search-topline"><span class="phase9-search-kicker">FUNCTIVO · DISCOVERY</span><button type="button" class="phase9-search-close" id="phase9SearchClose" aria-label="${pick("إغلاق البحث", "Close search", "Cerrar búsqueda", "Fermer la recherche", "Suche schließen", "Chiudi ricerca", "Fechar pesquisa", "Закрыть поиск", "关闭搜索", "検索を閉じる", "검색 닫기", "खोज बंद करें", "অনুসন্ধান বন্ধ করুন", "Aramayı kapat", "Tutup pencarian", "تلاش بند کریں")}">×</button></div>
        <h2 id="phase9SearchTitle">${pick("ما الذي تريد اكتشافه؟", "What would you like to discover?", "¿Qué te gustaría descubrir?", "Que souhaitez-vous découvrir ?", "Was möchten Sie entdecken?", "Cosa vuoi scoprire?", "O que pretende descobrir?", "Что вы хотите найти?", "您想探索什么内容？", "何をお探しですか？", "무엇을 찾고 계신가요?", "आप क्या खोजना चाहते हैं?", "আপনি কী জানতে চান?", "Ne keşfetmek istersiniz?", "Apa yang ingin Anda temukan?", "آپ کیا دریافت کرنا چاہتے ہیں؟")}</h2>
        <label class="phase9-search-input-wrap neumorphic-search neumorphic-search--lg"><span class="neumorphic-search__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19"><circle cx="11" cy="11" r="6.4" fill="none" stroke="currentColor" stroke-width="2.1"></circle><path d="M15.8 15.8 20 20" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"></path></svg></span><input id="phase9GlobalSearchInput" class="neumorphic-search__input" type="search" maxlength="${MAX_QUERY_LENGTH}" autocomplete="off" placeholder="" aria-label="${pick("ابحث في الموسوعة", "Search the knowledge hub", "Buscar en la base de conocimiento", "Rechercher dans le centre de connaissances", "Wissensdatenbank durchsuchen", "Cerca nel centro conoscenze", "Pesquisar no centro de conhecimento", "Поиск по базе знаний", "搜索知识中心", "知識ハブを検索", "지식 허브 검색", "ज्ञान केंद्र खोजें", "জ্ঞান কেন্দ্রে অনুসন্ধান করুন", "Bilgi merkezinde ara", "Cari di pusat pengetahuan", "علمی مرکز میں تلاش کریں")}" role="combobox" aria-autocomplete="list" aria-controls="phase9GlobalSearchResults" aria-expanded="false"></label>
        <div class="phase9-search-meta"><span>${pick("بحث شامل في فهرس الموسوعة", "Search across the entire knowledge index", "Buscar en todo el índice de conocimiento", "Rechercher dans tout l'index de connaissances", "Gesamten Wissensindex durchsuchen", "Cerca nell'intero indice della conoscenza", "Pesquisar em todo o índice de conhecimento", "Поиск по всему индексу знаний", "搜索整个知识索引", "知識インデックス全体を検索", "전체 지식 색인 통합 검색", "संपूर्ण ज्ञान सूचकांक में खोजें", "সমগ্র জ্ঞান সূচিতে অনুসন্ধান করুন", "Tüm bilgi dizininde ara", "Cari di seluruh indeks pengetahuan", "پورے علمی اشاریے میں تلاش کریں")}</span><span>${pick("↑ ↓ للتنقل · Enter للفتح", "↑ ↓ Navigate · Enter Open", "↑ ↓ Navegar · Enter Abrir", "↑ ↓ Naviguer · Entrée Ouvrir", "↑ ↓ Navigieren · Enter Öffnen", "↑ ↓ Naviga · Invio Apri", "↑ ↓ Navegar · Enter Abrir", "↑ ↓ Навигация · Enter Открыть", "↑ ↓ 选择 · Enter 打开", "↑ ↓ 移動 · Enter 開く", "↑ ↓ 이동 · Enter 열기", "↑ ↓ नेविगेट करें · Enter खोलें", "↑ ↓ নেভিগেট · Enter খুলুন", "↑ ↓ Gezin · Enter Aç", "↑ ↓ Navigasi · Enter Buka", "↑ ↓ نیویگیٹ · Enter کھولیں")}</span></div>
        <div class="phase9-search-results" id="phase9GlobalSearchResults" role="listbox" aria-label="${pick("اقتراحات البحث", "Search suggestions", "Sugerencias de búsqueda", "Suggestions de recherche", "Suchvorschläge", "Suggerimenti di ricerca", "Sugestões de pesquisa", "Подсказки поиска", "搜索建议", "検索候補", "검색 추천", "खोज सुझाव", "অনুসন্ধানের পরামর্শ", "Arama önerileri", "Saran pencarian", "تلاش کی تجاویز")}"><div class="phase9-search-empty">${pick("ابدأ الكتابة لاستكشاف الموسوعة.", "Start typing to explore the knowledge hub.", "Empieza a escribir para explorar la base de conocimiento.", "Commencez à saisir pour explorer le centre.", "Tippen Sie, um die Wissensdatenbank zu erkunden.", "Inizia a digitare per esplorare il centro conoscenze.", "Comece a escrever para explorar o centro de conhecimento.", "Начните вводить запрос, чтобы изучить базу знаний.", "开始输入以探索知识中心。", "入力を開始して知識ハブを探索してください。", "검색어를 입력하여 지식 허브를 탐색하세요.", "ज्ञान केंद्र देखने के लिए टाइप करना शुरू करें।", "জ্ঞান কেন্দ্র অন্বেষণ করতে টাইপ করা শুরু করুন।", "Bilgi merkezini keşfetmek için yazmaya başlayın.", "Mulai mengetik untuk menjelajahi pusat pengetahuan.", "علمی مرکز دریافت کرنے کے لیے لکھنا شروع کریں۔")}</div></div>
        <div class="phase9-search-footer"><span>${pick(`${INDEX.length} عنصرًا معرفيًا`, `${INDEX.length} knowledge entries`, `${INDEX.length} entradas de conocimiento`, `${INDEX.length} fiches de connaissances`, `${INDEX.length} Wissenseinträge`, `${INDEX.length} voci di conoscenza`, `${INDEX.length} entradas de conhecimento`, `Записей в базе знаний: ${INDEX.length}`, `共 ${INDEX.length} 条知识记录`, `${INDEX.length} 件の知識項目`, `지식 항목 ${INDEX.length}건`, `${INDEX.length} ज्ञान प्रविष्टियाँ`, `${INDEX.length}টি জ্ঞান এন্ট্রি`, `${INDEX.length} bilgi öğesi`, `${INDEX.length} entri pengetahuan`, `${INDEX.length} علمی اندراجات`)}</span><a id="phase9ViewAll" href="search.html?lang=${encodeURIComponent(language())}">${pick("البحث المتقدم ←", "Advanced search ↗", "Búsqueda avanzada ↗", "Recherche avancée ↗", "Erweiterte Suche ↗", "Ricerca avanzata ↗", "Pesquisa avançada ↗", "Расширенный поиск ↗", "高级搜索 ↗", "詳細検索 ↗", "고급 검색 ↗", "उन्नत खोज ↗", "উন্নত অনুসন্ধান ↗", "Gelişmiş arama ↗", "Pencarian lanjutan ↗", "اعلیٰ تلاش ↗")}</a></div>
      </section>`;
    document.body.append(overlay);

    const input = $("#phase9GlobalSearchInput", overlay);
    const results = $("#phase9GlobalSearchResults", overlay);
    const close = $("#phase9SearchClose", overlay);
    const viewAll = $("#phase9ViewAll", overlay);
    const refreshLabels = () => {
      trigger.setAttribute("aria-label", pick("فتح البحث (Ctrl أو Command + K)", "Open search (Ctrl or Command + K)", "Abrir búsqueda (Ctrl o Command + K)", "Ouvrir la recherche (Ctrl ou Command + K)", "Suche öffnen (Strg oder Command + K)", "Apri ricerca (Ctrl o Command + K)", "Abrir pesquisa (Ctrl ou Command + K)", "Открыть поиск (Ctrl или Command + K)", "打开搜索（Ctrl 或 Command + K）", "検索を開く（Ctrl または Command + K）", "검색 열기 (Ctrl 또는 Command + K)", "खोज खोलें (Ctrl या Command + K)", "অনুসন্ধান খুলুন (Ctrl বা Command + K)", "Aramayı aç (Ctrl veya Command + K)", "Buka pencarian (Ctrl atau Command + K)", "تلاش کھولیں (Ctrl یا Command + K)"));
      trigger.title = pick(`بحث · ${kbdLabel}`, `Search · ${kbdLabel}`, `Buscar · ${kbdLabel}`, `Rechercher · ${kbdLabel}`, `Suchen · ${isMacPlatform ? "⌘K" : "Strg K"}`, `Cerca · ${kbdLabel}`, `Pesquisar · ${kbdLabel}`, `Поиск · ${kbdLabel}`, `搜索 · ${kbdLabel}`, `検索 · ${kbdLabel}`, `검색 · ${kbdLabel}`, `खोज · ${kbdLabel}`, `অনুসন্ধান · ${kbdLabel}`, `Ara · ${kbdLabel}`, `Cari · ${kbdLabel}`, `تلاش · ${kbdLabel}`);
      close.setAttribute("aria-label", pick("إغلاق البحث", "Close search", "Cerrar búsqueda", "Fermer la recherche", "Suche schließen", "Chiudi ricerca", "Fechar pesquisa", "Закрыть поиск", "关闭搜索", "検索を閉じる", "검색 닫기", "खोज बंद करें", "অনুসন্ধান বন্ধ করুন", "Aramayı kapat", "Tutup pencarian", "تلاش بند کریں"));
      $("#phase9SearchTitle", overlay).textContent = pick("ما الذي تريد اكتشافه؟", "What would you like to discover?", "¿Qué te gustaría descubrir?", "Que souhaitez-vous découvrir ?", "Was möchten Sie entdecken?", "Cosa vuoi scoprire?", "O que pretende descobrir?", "Что вы хотите найти?", "您想探索什么内容？", "何をお探しですか？", "무엇을 찾고 계신가요?", "आप क्या खोजना चाहते हैं?", "আপনি কী জানতে চান?", "Ne keşfetmek istersiniz?", "Apa yang ingin Anda temukan?", "آپ کیا دریافت کرنا چاہتے ہیں؟");
      input.placeholder = "";
      input.setAttribute("aria-label", pick("ابحث في الموسوعة", "Search the knowledge hub", "Buscar en la base de conocimiento", "Rechercher dans le centre de connaissances", "Wissensdatenbank durchsuchen", "Cerca nel centro conoscenze", "Pesquisar no centro de conhecimento", "Поиск по базе знаний", "搜索知识中心", "知識ハブを検索", "지식 허브 검색", "ज्ञान केंद्र खोजें", "জ্ঞান কেন্দ্রে অনুসন্ধান করুন", "Bilgi merkezinde ara", "Cari di pusat pengetahuan", "علمی مرکز میں تلاش کریں"));
      $(".phase9-search-meta", overlay).innerHTML = `<span>${pick("بحث شامل في فهرس الموسوعة", "Search across the entire knowledge index", "Buscar en todo el índice de conocimiento", "Rechercher dans tout l'index de connaissances", "Gesamten Wissensindex durchsuchen", "Cerca nell'intero indice della conoscenza", "Pesquisar em todo o índice de conhecimento", "Поиск по всему индексу знаний", "搜索整个知识索引", "知識インデックス全体を検索", "전체 지식 색인 통합 검색", "संपूर्ण ज्ञान सूचकांक में खोजें", "সমগ্র জ্ঞান সূচিতে অনুসন্ধান করুন", "Tüm bilgi dizininde ara", "Cari di seluruh indeks pengetahuan", "پورے علمی اشاریے میں تلاش کریں")}</span><span>${pick("↑ ↓ للتنقل · Enter للفتح", "↑ ↓ Navigate · Enter Open", "↑ ↓ Navegar · Enter Abrir", "↑ ↓ Naviguer · Entrée Ouvrir", "↑ ↓ Navigieren · Enter Öffnen", "↑ ↓ Naviga · Invio Apri", "↑ ↓ Navegar · Enter Abrir", "↑ ↓ Навигация · Enter Открыть", "↑ ↓ 选择 · Enter 打开", "↑ ↓ 移動 · Enter 開く", "↑ ↓ 이동 · Enter 열기", "↑ ↓ नेविगेट करें · Enter खोलें", "↑ ↓ নেভিগেট · Enter খুলুন", "↑ ↓ Gezin · Enter Aç", "↑ ↓ Navigasi · Enter Buka", "↑ ↓ نیویگیٹ · Enter کھولیں")}</span>`;
      $(".phase9-search-results", overlay).setAttribute("aria-label", pick("اقتراحات البحث", "Search suggestions", "Sugerencias de búsqueda", "Suggestions de recherche", "Suchvorschläge", "Suggerimenti di ricerca", "Sugestões de pesquisa", "Подсказки поиска", "搜索建议", "検索候補", "검색 추천", "खोज सुझाव", "অনুসন্ধানের পরামর্শ", "Arama önerileri", "Saran pencarian", "تلاش کی تجاویز"));
      viewAll.textContent = pick("البحث المتقدم ←", "Advanced search ↗", "Búsqueda avanzada ↗", "Recherche avancée ↗", "Erweiterte Suche ↗", "Ricerca avanzata ↗", "Pesquisa avançada ↗", "Расширенный поиск ↗", "高级搜索 ↗", "詳細検索 ↗", "고급 검색 ↗", "उन्नत खोज ↗", "উন্নত অনুসন্ধান ↗", "Gelişmiş arama ↗", "Pencarian lanjutan ↗", "اعلیٰ تلاش ↗");
      $(".phase9-search-footer > span", overlay).textContent = pick(`${INDEX.length} عنصرًا معرفيًا`, `${INDEX.length} knowledge entries`, `${INDEX.length} entradas de conocimiento`, `${INDEX.length} fiches de connaissances`, `${INDEX.length} Wissenseinträge`, `${INDEX.length} voci di conoscenza`, `${INDEX.length} entradas de conhecimento`, `Записей в базе знаний: ${INDEX.length}`, `共 ${INDEX.length} 条知识记录`, `${INDEX.length} 件の知識項目`, `지식 항목 ${INDEX.length}건`, `${INDEX.length} ज्ञान प्रविष्टियाँ`, `${INDEX.length}টি জ্ঞান এন্ট্রি`, `${INDEX.length} bilgi öğesi`, `${INDEX.length} entri pengetahuan`, `${INDEX.length} علمی اندراجات`);
      if (input.value.trim()) renderGlobalResults(input.value);
      else showEmpty(pick("ابدأ الكتابة لاستكشاف الموسوعة.", "Start typing to explore the knowledge hub.", "Empieza a escribir para explorar la base de conocimiento.", "Commencez à saisir pour explorer le centre.", "Tippen Sie, um die Wissensdatenbank zu erkunden.", "Inizia a digitare per esplorare il centro conoscenze.", "Comece a escrever para explorar o centro de conhecimento.", "Начните вводить запрос, чтобы изучить базу знаний.", "开始输入以探索知识中心。", "入力を開始して知識ハブを探索してください。", "검색어를 입력하여 지식 허브를 탐색하세요.", "ज्ञान केंद्र देखने के लिए टाइप करना शुरू करें।", "জ্ঞান কেন্দ্র অন্বেষণ করতে টাইপ করা শুরু করুন।", "Bilgi merkezini keşfetmek için yazmaya başlayın.", "Mulai mengetik untuk menjelajahi pusat pengetahuan.", "علمی مرکز دریافت کرنے کے لیے لکھنا شروع کریں۔"));
    };
    const languageObserver = new MutationObserver(() => refreshLabels());
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    let timer = 0;
    let activeIndex = -1;
    let lastFocus = null;
    let currentResults = [];

    function showEmpty(text) {
      results.innerHTML = `<div class="phase9-search-empty">${escapeHtml(text)}</div>`;
      input.setAttribute("aria-expanded", "false");
      currentResults = [];
      activeIndex = -1;
      input.removeAttribute("aria-activedescendant");
    }

    function updateViewAll() {
      const url = new URL("search.html", location.href);
      const query = input.value.trim();
      if (query) url.searchParams.set("q", query);
      else url.searchParams.delete("q");
      url.searchParams.set("lang", language());
      viewAll.href = url.href;
    }

    function groupLabelFor(kind) {
      return kind === "category" ? pick("مجالات معرفية", "Knowledge fields", "Áreas de conocimiento", "Domaines de connaissance", "Wissensbereiche", "Aree di conoscenza", "Áreas de conhecimento", "Области знаний", "知识领域", "知識分野", "지식 분야", "ज्ञान क्षेत्र", "জ্ঞান ক্ষেত্র", "Bilgi alanları", "Bidang pengetahuan", "علمی شعبے")
        : kind === "topic" ? pick("موضوعات", "Topics", "Temas", "Sujets", "Themen", "Argomenti", "Temas", "Темы", "主题", "トピック", "주제", "विषय", "বিষয়", "Konular", "Topik", "موضوعات")
        : kind === "record" ? pick("ملفات مرجعية", "Reference profiles", "Perfiles de referencia", "Fiches de référence", "Referenzprofile", "Schede di riferimento", "Perfis de referência", "Справочные профили", "参考条目", "参考プロファイル", "참조 항목", "संदर्भ प्रोफ़ाइल", "রেফারেন্স প্রোফাইল", "Referans profilleri", "Profil referensi", "حوالہ جاتی پروفائلز")
        : pick("دليل تقني", "Technical directory", "Directorio técnico", "Annuaire technique", "Technisches Verzeichnis", "Catalogo tecnico", "Catálogo técnico", "Технический каталог", "技术目录", "技術ディレクトリ", "기술 디렉터리", "तकनीकी निर्देशिका", "প্রযুক্তি নির্দেশিকা", "Teknik dizin", "Direktori teknis", "تکنیکی ڈائریکٹری");
    }

    function renderGlobalResults(query) {
      const value = String(query || "").slice(0, MAX_QUERY_LENGTH).trim();
      updateViewAll();
      if (!value) {
        showEmpty(pick("ابدأ الكتابة لاستكشاف الموسوعة.", "Start typing to explore the knowledge hub.", "Empieza a escribir para explorar la base de conocimiento.", "Commencez à saisir pour explorer le centre.", "Tippen Sie, um die Wissensdatenbank zu erkunden.", "Inizia a digitare per esplorare il centro conoscenze.", "Comece a escrever para explorar o centro de conhecimento.", "Начните вводить запрос, чтобы изучить базу знаний.", "开始输入以探索知识中心。", "入力を開始して知識ハブを探索してください。", "검색어를 입력하여 지식 허브를 탐색하세요.", "ज्ञान केंद्र देखने के लिए टाइप करना शुरू करें।", "জ্ঞান কেন্দ্র অন্বেষণ করতে টাইপ করা শুরু করুন।", "Bilgi merkezini keşfetmek için yazmaya başlayın.", "Mulai mengetik untuk menjelajahi pusat pengetahuan.", "علمی مرکز دریافت کرنے کے لیے لکھنا شروع کریں۔"));
        return;
      }
      const found = search(value, { language: language(), limit: 10 });
      activeIndex = -1;
      input.removeAttribute("aria-activedescendant");
      if (!found.length) {
        const correction = suggestCorrection(value);
        showEmpty(correction
          ? pick(`لم نجد تطابقًا. جرّب «${correction}».`, `No exact matches. Try “${correction}”.`, `Sin coincidencias exactas. Prueba «${correction}».`, `Aucune correspondance exacte. Essayez « ${correction} ».`, `Keine exakten Treffer. Versuchen Sie „${correction}“.`, `Nessuna corrispondenza esatta. Prova «${correction}».`, `Sem correspondências exatas. Experimente «${correction}».`, `Точных совпадений не найдено. Попробуйте «${correction}».`, `未找到精确匹配。请尝试“${correction}”。`, `完全一致が見つかりません。「${correction}」をお試しください。`, `정확히 일치하는 항목이 없습니다. 「${correction}」을(를) 입력해 보세요.`, `सटीक मिलान नहीं मिला। “${correction}” आज़माएँ।`, `সঠিক মিল পাওয়া যায়নি। “${correction}” চেষ্টা করুন।`, `Tam eşleşme bulunamadı. “${correction}” deneyin.`, `Tidak ada kecocokan tepat. Coba “${correction}”.`, `درست مطابقت نہیں ملی۔ “${correction}” آزمائیں۔`)
          : pick("لا توجد نتائج مطابقة. جرّب كلمة أخرى أو افتح البحث المتقدم.", "No matches. Try another keyword or open advanced search.", "No hay resultados. Prueba otra palabra clave o abre la búsqueda avanzada.", "Aucun résultat. Essayez un autre mot-clé ou ouvrez la recherche avancée.", "Keine Treffer. Versuchen Sie ein anderes Stichwort oder die erweiterte Suche.", "Nessun risultato. Prova un'altra parola chiave o apri la ricerca avanzata.", "Sem resultados. Experimente outra palavra-chave ou abra a pesquisa avançada.", "Совпадений не найдено. Попробуйте другое слово или откройте расширенный поиск.", "未找到匹配结果。请尝试其他关键词或打开高级搜索。", "一致する結果が見つかりません。別のキーワードまたは詳細検索をお試しください。", "일치하는 결과가 없습니다. 다른 검색어를 입력하거나 고급 검색을 이용해 보세요.", "कोई परिणाम नहीं मिला। दूसरा शब्द आज़माएँ या उन्नत खोज खोलें।", "কোনো ফলাফল পাওয়া যায়নি। অন্য কোনো শব্দ চেষ্টা করুন বা উন্নত অনুসন্ধান খুলুন।", `Eşleşme bulunamadı. Başka bir anahtar kelime deneyin veya gelişmiş aramayı açın.`, "Tidak ada hasil yang cocok. Coba kata kunci lain atau buka pencarian lanjutan.", "کوئی نتیجہ نہیں ملا۔ دوسرا لفظ آزمائیں یا اعلیٰ تلاش کھولیں۔"));
        updateViewAll();
        return;
      }
      const groupOrder = ["category", "topic", "record", "directory"];
      const buckets = new Map();
      for (const item of found) {
        const key = groupOrder.includes(item.kind) ? item.kind : "directory";
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(item);
      }
      const ordered = [];
      let sequentialIndex = 0;
      const groupedHtml = groupOrder.filter((key) => buckets.has(key)).map((key) => {
        const items = buckets.get(key);
        const header = `<div class="phase9-search-group-header" role="presentation"><span>${escapeHtml(groupLabelFor(key))}</span><b>${items.length}</b></div>`;
        const rows = items.map((item) => {
          const index = sequentialIndex;
          sequentialIndex += 1;
          ordered.push(item);
          const category = categoryById.get(item.category);
          const catTitle = category ? (language() === "ur" ? (category.nameUr || category.en) : language() === "id" ? (category.nameId || category.en) : language() === "tr" ? (category.tr || category.en) : language() === "bn" ? (category.bn || category.en) : language() === "hi" ? (category.hi || category.en) : language() === "ko" ? (category.ko || category.en) : language() === "ja" ? (category.ja || category.en) : language() === "zh" ? (category.zh || category.en) : language() === "ru" ? (category.ru || category.en) : language() === "pt" ? (category.pt || category.en) : language() === "it" ? (category.it || category.en) : language() === "de" ? (category.de || category.en) : language() === "fr" ? (category.fr || category.en) : language() === "es" ? (category.es || category.en) : language() === "en" ? category.en : category.name) : "";
          const singularGroup = item.kind === "category" ? pick("مجال معرفي", "Knowledge field", "Área de conocimiento", "Domaine de connaissance", "Wissensbereich", "Area di conoscenza", "Área de conhecimento", "Область знаний", "知识领域", "知識分野", "지식 분야", "ज्ञान क्षेत्र", "জ্ঞান ক্ষেত্র", "Bilgi alanı", "Bidang pengetahuan", "علمی شعبہ")
            : item.kind === "topic" ? pick("موضوع", "Topic", "Tema", "Sujet", "Thema", "Argomento", "Tema", "Тема", "主题", "トピック", "주제", "विषय", "বিষয়", "Konu", "Topik", "موضوع")
            : item.kind === "record" ? pick("ملف مرجعي", "Reference profile", "Perfil de referencia", "Fiche de référence", "Referenzprofil", "Scheda di riferimento", "Perfil de referência", "Справочный профиль", "参考条目", "参考プロファイル", "참조 항목", "संदर्भ प्रोफ़ाइल", "রেফারেন্স প্রোফাইল", "Referans profili", "Profil referensi", "حوالہ جاتی پروفائل")
            : pick("دليل تقني", "Technical directory", "Directorio técnico", "Annuaire technique", "Technisches Verzeichnis", "Catalogo tecnico", "Catálogo técnico", "Технический каталог", "技术目录", "技術ディレクトリ", "기술 디렉터리", "तकनीकी निर्देशिका", "প্রযুক্তি নির্দেশিকা", "Teknik dizin", "Direktori teknis", "تکنیکی ڈائریکٹری");
          return `<a id="phase9SearchResult-${index}" class="phase9-search-result" role="option" aria-selected="false" data-result-index="${index}" href="${escapeHtml(item.href)}"><span class="phase9-search-result-icon">${escapeHtml(item.icon || category?.icon || "⌕")}</span><span class="phase9-search-result-copy"><strong>${highlight(item.displayTitle, value)}</strong><small>${escapeHtml(singularGroup)}${catTitle ? ` · ${escapeHtml(catTitle)}` : ""}</small></span><span class="phase9-search-result-arrow">↗</span></a>`;
        }).join("");
        return header + rows;
      }).join("");
      currentResults = ordered;
      const correction = found[0]?.score < 20 ? suggestCorrection(value) : "";
      results.innerHTML = `${correction ? `<button type="button" class="phase9-search-correction" id="phase9ApplyCorrection">${pick(`ابحث بدلًا من ذلك عن «${escapeHtml(correction)}»`, `Search instead for “${escapeHtml(correction)}”`, `Buscar en su lugar «${escapeHtml(correction)}»`, `Rechercher plutôt « ${escapeHtml(correction)} »`, `Stattdessen nach „${escapeHtml(correction)}“ suchen`, `Cerca invece «${escapeHtml(correction)}»`, `Pesquisar antes por «${escapeHtml(correction)}»`, `Искать вместо этого «${escapeHtml(correction)}»`, `改搜“${escapeHtml(correction)}”`, `代わりに「${escapeHtml(correction)}」で検索`, `대신 「${escapeHtml(correction)}」(으)로 검색`, `इसके बजाय “${escapeHtml(correction)}” खोजें`, `এর পরিবর্তে “${escapeHtml(correction)}” খুঁজুন`, `Bunun yerine “${escapeHtml(correction)}” ara`, `Cari sebagai gantinya “${escapeHtml(correction)}”`, `اس کے بجائے “${escapeHtml(correction)}” تلاش کریں`)}</button>` : ""}${groupedHtml}`;
      input.setAttribute("aria-expanded", "true");
      $("#phase9ApplyCorrection", results)?.addEventListener("click", () => {
        input.value = correction;
        window.FUNCTIVO_SYNC_SEARCH_CLEAR?.();
        renderGlobalResults(correction);
        input.focus();
      });
      updateViewAll();
    }

    function scheduleSearch(query) {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => renderGlobalResults(query), 110);
    }

    function setActive(index) {
      const nodes = $$("[data-result-index]", results);
      if (!nodes.length) return;
      activeIndex = Math.max(0, Math.min(nodes.length - 1, index));
      nodes.forEach((node, current) => {
        node.setAttribute("aria-selected", String(current === activeIndex));
        node.classList.toggle("is-active", current === activeIndex);
      });
      input.setAttribute("aria-activedescendant", `phase9SearchResult-${activeIndex}`);
      nodes[activeIndex].scrollIntoView({ block: "nearest" });
    }

    function open() {
      if (overlay.hidden) {
        lastFocus = document.activeElement;
        overlay.hidden = false;
        document.body.classList.add("phase9-search-open");
        trigger.setAttribute("aria-expanded", "true");
        input.value = "";
        window.FUNCTIVO_SYNC_SEARCH_CLEAR?.();
        renderGlobalResults("");
        window.requestAnimationFrame(() => input.focus());
      }
    }

    function dismiss() {
      if (overlay.hidden) return;
      overlay.hidden = true;
      document.body.classList.remove("phase9-search-open");
      trigger.setAttribute("aria-expanded", "false");
      if (lastFocus?.isConnected) lastFocus.focus();
    }

    trigger.addEventListener("click", open);
    close.addEventListener("click", dismiss);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) dismiss(); });
    input.addEventListener("input", () => scheduleSearch(input.value));
    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && currentResults.length) { event.preventDefault(); setActive(activeIndex + 1); }
      else if (event.key === "ArrowUp" && currentResults.length) { event.preventDefault(); setActive(activeIndex < 0 ? currentResults.length - 1 : activeIndex - 1); }
      else if (event.key === "Enter") {
        event.preventDefault();
        const selected = results.querySelector(`[data-result-index="${activeIndex}"]`);
        if (selected) location.href = selected.href;
        else location.href = viewAll.href;
      } else if (event.key === "Escape") { event.preventDefault(); dismiss(); }
    });
    overlay.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const focusable = $$('button:not([disabled]), input:not([disabled]), a[href]', overlay).filter((node) => node.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });

    document.addEventListener("keydown", (event) => {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); open(); return; }
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) { event.preventDefault(); open(); return; }
      if (event.key === "Escape" && !overlay.hidden) dismiss();
    });


  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectGlobalSearch, { once: true });
  else injectGlobalSearch();
})();

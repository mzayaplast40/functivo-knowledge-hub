/**
 * Typed relationship graph model shared by the browser explorer and Node tests.
 * Only explicitly published content is eligible for public graph exposure.
 */
export function createKnowledgeGraph({ categories = [], topics = [], records = [], phase4 = {}, devices = [], language = 'ar' } = {}) {
  const nodes = [];
  const edges = [];
  const nodeIds = new Set();
  const edgeKeys = new Set();
  const titleFor = item => language === 'en'
    ? (item.titleEn || item.en || item.title || item.nameEn || item.name || item.id)
    : language === 'ru'
      ? (item.titleRu || item.ru || item.titleEn || item.en || item.nameRu || item.nameEn || item.title || item.name || item.id)
      : language === 'es'
        ? (item.titleEs || item.es || item.titleEn || item.en || item.nameEs || item.nameEn || item.title || item.name || item.id)
        : (item.title || item.name || item.titleEn || item.en || item.id);
  const descriptionFor = item => language === 'en'
    ? (item.summaryEn || item.descriptionEn || item.summary || '')
    : language === 'ru'
      ? (item.summaryRu || item.descriptionRu || item.summaryEn || item.descriptionEn || item.summary || '')
      : language === 'es'
        ? (item.summaryEs || item.descriptionEs || item.summaryEn || item.descriptionEn || item.summary || '')
        : (item.summary || item.description || item.summaryEn || '');
  const urlFor = (type, item) => {
    const id = encodeURIComponent(item.id || '');
    if (type === 'category') return `category.html?id=${id}`;
    if (type === 'topic') return `topic.html?id=${id}`;
    if (type === 'record') return `record.html?type=${encodeURIComponent(item.type || '')}&id=${encodeURIComponent(item.slug || item.id || '')}`;
    if (type === 'device') return `devices.html#device-${id}`;
    if (type === 'osUpdate') return `os-updates.html?id=${id}`;
    const page = type === 'software' ? 'software' : type === 'driver' ? 'drivers' : 'operating-systems';
    return `${page}.html?id=${id}`;
  };
  const addNode = (type, item, categoryId = '') => {
    const id = `${type}:${item.id}`;
    if (nodeIds.has(id)) return nodes.find(node => node.id === id);
    nodeIds.add(id);
    const node = {
      id,
      rawId: String(item.id),
      type,
      categoryId: categoryId || item.category || '',
      title: String(titleFor(item) || item.id),
      description: String(descriptionFor(item) || ''),
      href: urlFor(type, item),
      item
    };
    nodes.push(node);
    return node;
  };
  const addEdge = (from, to, relation, sourceUrl = '') => {
    if (!from || !to || from === to) return;
    const key = `${from}\u0000${to}\u0000${relation}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    edges.push({ from, to, relation, sourceUrl });
  };

  const categoryMap = new Map();
  for (const item of categories) categoryMap.set(item.id, addNode('category', item));
  for (const item of topics) {
    const node = addNode('topic', item, item.category);
    const parent = categoryMap.get(item.category);
    if (parent) addEdge(node.id, parent.id, 'belongs');
  }

  const publishedRecords = (Array.isArray(records) ? records : []).filter(item => item?.contentStatus === 'Published');
  const publicRecordMap = new Map();
  for (const item of publishedRecords) {
    const node = addNode('record', item, item.category);
    publicRecordMap.set(item.id, node);
    const parent = categoryMap.get(item.category);
    if (parent) addEdge(node.id, parent.id, 'belongs');
  }
  for (const item of publishedRecords) {
    for (const relatedId of Array.isArray(item.relatedIds) ? item.relatedIds : []) {
      const related = publicRecordMap.get(relatedId);
      if (related) addEdge(`record:${item.id}`, related.id, 'explicit-related');
    }
  }

  const phaseGroups = [
    ['software', phase4.software || []],
    ['driver', phase4.drivers || []],
    ['os', phase4.operatingSystems || []]
  ];
  const driverById = new Map();
  for (const [type, items] of phaseGroups) {
    for (const item of items) {
      const node = addNode(type, item, item.category);
      if (type === 'driver') driverById.set(item.id, node);
      const parent = categoryMap.get(item.category);
      if (parent) addEdge(node.id, parent.id, 'belongs');
    }
  }
  for (const item of devices) {
    const node = addNode('device', item, 'devices');
    const parent = categoryMap.get('devices');
    if (parent) addEdge(node.id, parent.id, 'belongs');
  }

  const osById = new Map((phase4.operatingSystems || []).map(item => [item.id, item]));
  const osNodeIds = new Set([...osById.keys()].map(id => `os:${id}`));
  for (const update of phase4.osUpdates || []) {
    const node = addNode('osUpdate', update, 'operating-systems');
    for (const releaseId of Array.isArray(update.osReleaseIds) ? update.osReleaseIds : []) {
      if (osNodeIds.has(`os:${releaseId}`)) addEdge(node.id, `os:${releaseId}`, 'applies-to-release', typeof update.officialUrl === 'string' && /^https:\/\//i.test(update.officialUrl) ? update.officialUrl : '');
    }
  }

  for (const compatibility of phase4.compatibility || []) {
    const sourceValid = typeof compatibility.sourceUrl === 'string' && /^https:\/\//i.test(compatibility.sourceUrl);
    if (!sourceValid || !['listed-by-vendor', 'os-selector'].includes(compatibility.status)) continue;
    const driver = driverById.get(compatibility.driverId);
    if (!driver) continue;
    const scopeId = `scope:${compatibility.id}`;
    if (!nodeIds.has(scopeId)) {
      nodeIds.add(scopeId);
      const scopeTitle = language === 'en'
        ? (compatibility.osScopeEn || compatibility.operatingSystem || 'Vendor OS scope')
        : language === 'ru'
          ? (compatibility.osScopeRu || compatibility.osScopeEn || compatibility.operatingSystem || 'Область ОС производителя')
          : language === 'es'
            ? (compatibility.osScopeEs || compatibility.osScopeEn || compatibility.operatingSystem || 'Alcance de SO del fabricante')
            : (compatibility.osScope || compatibility.operatingSystem || 'نطاق نظام لدى المورد');
      nodes.push({
        id: scopeId,
        rawId: String(compatibility.id),
        type: 'scope',
        title: String(scopeTitle),
        description: language === 'en'
          ? 'OS scope as stated by the vendor; it is not mapped to a specific feature release.'
          : language === 'ru'
            ? 'Область ОС, указанная производителем; она не сопоставлена с конкретным функциональным выпуском.'
            : language === 'es'
              ? 'Alcance de SO indicado por el fabricante; no corresponde a una versión de características específica.'
              : 'نطاق النظام كما ورد لدى المورد؛ لا يحدد إصدار ميزات بعينه.',
        href: '',
        item: compatibility
      });
    }
    addEdge(driver.id, scopeId, compatibility.status === 'os-selector' ? 'selector' : 'compatibility', compatibility.sourceUrl);
  }

  return { nodes, edges };
}

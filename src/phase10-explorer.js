import { createKnowledgeGraph } from './phase10-graph-model.mjs';

(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const state = { language: new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar', nodes: [], edges: [], selected: 'category:drivers', compare: [] };
  const labels = {
    ar: { field: 'مجال', topic: 'موضوع', record: 'سجل منشور', software: 'برنامج', driver: 'تعريف جهاز', os: 'إصدار نظام', device: 'فئة أجهزة', osUpdate: 'تحديث نظام', scope: 'نطاق نظام لدى المورد', belongs: 'ينتمي إلى المجال', compatibility: 'علاقة توافق مسندة إلى المورد', selector: 'يتطلب اختيار النظام من صفحة المورد', none: 'لا توجد علاقات موثقة متاحة لهذا العنصر بعد.', center: 'العنصر المركزي', missing: 'غير متاح في السجل', choose: 'اختر عنصرين على الأقل لبدء المقارنة.', max: 'يمكن اختيار أربعة عناصر كحد أقصى.', noItems: 'لا توجد عناصر منشورة من هذا النوع في المكتبة العامة.', search: 'ابحث بالاسم أو المعرف', count: 'عنصرًا', relationships: 'علاقة', languageButton: 'EN', noResults: 'لا توجد نتائج مطابقة.' },
    en: { field: 'Field', topic: 'Topic', record: 'Published record', software: 'Software', driver: 'Device driver', os: 'OS release', device: 'Device category', osUpdate: 'OS update', scope: 'Vendor OS scope', belongs: 'Belongs to field', compatibility: 'Vendor-listed compatibility', selector: 'OS must be selected on vendor page', none: 'No verified relationship is available for this item yet.', center: 'Central item', missing: 'Not recorded', choose: 'Choose at least two items to compare.', max: 'You can select up to four items.', noItems: 'No published items of this type are available in the public library.', search: 'Search by name or ID', count: 'items', relationships: 'relationships', languageButton: 'عربي', noResults: 'No matching results.' }
  };
  const t = key => labels[state.language][key] || key;
  function buildGraph() {
    const graph = createKnowledgeGraph({
      categories: window.FUNCTIVO_DATA?.categories || [],
      topics: window.FUNCTIVO_TAXONOMY?.topics || [],
      records: window.FUNCTIVO_RECORDS?.records || [],
      phase4: window.FUNCTIVO_PHASE4 || {},
      devices: window.FUNCTIVO_DEVICE_SECTIONS || [],
      language: state.language
    });
    state.nodes = graph.nodes;
    state.edges = graph.edges;
    $('#graphCounts').textContent = `${state.nodes.length} ${t('count')} · ${state.edges.length} ${t('relationships')}`;
    if (!state.nodes.some(node => node.id === state.selected)) state.selected = state.nodes.find(node => node.type === 'category')?.id || state.nodes[0]?.id || '';
  }

  function applyLanguage() {
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar][data-en]').forEach(node => { node.textContent = node.dataset[state.language]; });
    $('#explorerLanguage').textContent = t('languageButton');
    const graphSearch = $('#graphSearch');
    if (graphSearch) {
      graphSearch.placeholder = '';
      graphSearch.setAttribute('aria-label', t('search'));
    }
    $('#graphCounts').textContent = `${state.nodes.length} ${t('count')} · ${state.edges.length} ${t('relationships')}`;
    const localizedTitle = state.language === 'en' ? 'Knowledge Relationships & Comparison | Functivo Knowledge Hub' : 'العلاقات المعرفية والمقارنة | Functivo Knowledge Hub';
    const localizedDesc = state.language === 'en'
      ? 'Explore verified relationships across topics, devices, software, drivers and compare reference entries.'
      : 'استكشف العلاقات الموثقة بين الموضوعات والأجهزة والبرامج والتعريفات وقارن السجلات المعرفية.';
    document.title = localizedTitle;
    window.FUNCTIVO_UPDATE_SEO?.({ lang: state.language, title: localizedTitle, description: localizedDesc });
    buildGraph();
    renderGraphOptions($('#graphSearch').value || '');
    renderGraph();
    renderComparePicker();
  }

  function relationLabel(edge) {
    if (edge.relation === 'belongs') return t('belongs');
    if (edge.relation === 'selector') return t('selector');
    if (edge.relation === 'applies-to-release') return state.language === 'en' ? 'Update applies to this release' : 'التحديث مرتبط بهذا الإصدار';
    if (edge.relation === 'explicit-related') return state.language === 'en' ? 'Explicit related record' : 'سجل مرتبط صراحةً';
    return t('compatibility');
  }

  function renderGraphOptions(filter = '') {
    const query = filter.trim().toLocaleLowerCase();
    const options = state.nodes.filter(node => !query || `${node.title} ${node.rawId}`.toLocaleLowerCase().includes(query)).slice(0, 250);
    const select = $('#graphSelect');
    select.innerHTML = options.map(node => `<option value="${escapeHtml(node.id)}" ${node.id === state.selected ? 'selected' : ''}>${escapeHtml(node.title)} · ${escapeHtml(t(node.type === 'category' ? 'field' : node.type))}</option>`).join('');
    if (!options.some(node => node.id === state.selected) && options.length) state.selected = options[0].id;
    if (!options.length) select.innerHTML = `<option value="">${escapeHtml(t('noResults'))}</option>`;
  }

  function svgElement(tag, attributes = {}) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
    return node;
  }

  function renderGraph() {
    const selected = state.nodes.find(node => node.id === state.selected);
    const svg = $('#relationshipGraph');
    svg.replaceChildren();
    if (!selected) return;
    const relationships = state.edges.filter(edge => edge.from === selected.id || edge.to === selected.id).slice(0, 12);
    const neighborIds = relationships.map(edge => edge.from === selected.id ? edge.to : edge.from);
    const neighbors = neighborIds.map(id => state.nodes.find(node => node.id === id)).filter(Boolean);
    $('#graphCenterTitle').textContent = selected.title;
    $('#graphCenterDescription').textContent = selected.description || selected.rawId;
    const center = { x: 400, y: 225 };
    const radius = neighbors.length > 7 ? 178 : 150;
    const positions = neighbors.map((node, index) => {
      const angle = (Math.PI * 2 * index / Math.max(1, neighbors.length)) - Math.PI / 2;
      return { node, x: center.x + Math.cos(angle) * radius, y: center.y + Math.sin(angle) * radius, edge: relationships[index] };
    });
    positions.forEach(point => svg.append(svgElement('line', { x1: center.x, y1: center.y, x2: point.x, y2: point.y, class: 'phase10-svg-edge' })));
    positions.forEach(point => {
      const group = svgElement('g', { role: 'button', tabindex: 0, 'aria-label': point.node.title, 'data-node-id': point.node.id, class: 'phase10-svg-selectable' });
      const color = point.node.type === 'category' ? '#7d5ccd' : point.node.type === 'scope' ? '#9b8b65' : point.node.type === 'topic' ? '#3a8d93' : '#7a66a7';
      group.append(svgElement('circle', { cx: point.x, cy: point.y, r: 28, fill: color, class: 'phase10-svg-node' }));
      const label = svgElement('text', { x: point.x, y: point.y, class: 'phase10-svg-label' });
      const rawLabel = point.node.title.length > 14 ? `${point.node.title.slice(0, 13)}…` : point.node.title;
      label.textContent = rawLabel;
      group.append(label);
      svg.append(group);
    });
    svg.append(svgElement('circle', { cx: center.x, cy: center.y, r: 48, class: 'phase10-svg-center' }));
    const centerLabel = svgElement('text', { x: center.x, y: center.y, class: 'phase10-svg-label' });
    centerLabel.textContent = selected.title.length > 20 ? `${selected.title.slice(0, 19)}…` : selected.title;
    svg.append(centerLabel);
    const centerCaption = svgElement('text', { x: center.x, y: 286, class: 'phase10-svg-caption' });
    centerCaption.textContent = t('center');
    svg.append(centerCaption);

    const list = $('#relationshipList');
    list.replaceChildren();
    if (!neighbors.length) {
      const p = document.createElement('p'); p.className = 'phase10-empty-note'; p.textContent = t('none'); list.append(p); return;
    }
    for (const point of positions) {
      const item = point.node;
      const link = document.createElement(item.href ? 'a' : 'span');
      link.className = 'phase10-relationship-item-main';
      if (item.href) link.href = item.href;
      const dot = document.createElement('span'); dot.className = 'phase10-node-dot';
      const copy = document.createElement('span');
      const title = document.createElement('b'); title.textContent = item.title;
      const sub = document.createElement('small'); sub.textContent = `${relationLabel(point.edge)} · ${item.rawId}`;
      copy.append(title, sub); link.append(dot, copy);
      const wrapper = document.createElement('div'); wrapper.className = 'phase10-relationship-item'; wrapper.append(link);
      if (point.edge.sourceUrl) {
        const source = document.createElement('a'); source.href = point.edge.sourceUrl; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = state.language === 'en' ? 'Vendor source' : 'مصدر المورد'; source.className = 'phase10-source-link';
        wrapper.append(source);
      }
      list.append(wrapper);
    }
  }

  const compareFields = {
    software: [ ['publisher','publisher'], ['version','version'], ['releaseDate','releaseDate'], ['license','license'], ['platforms','platforms'], ['architectures','architectures'], ['requirements','requirements'], ['officialUrl','officialUrl'], ['lastVerified','lastVerified'] ],
    driver: [ ['manufacturer','manufacturer'], ['device','device'], ['driverName','driverName'], ['version','version'], ['releaseDate','releaseDate'], ['fileSize','fileSize'], ['operatingSystems','operatingSystems'], ['architectures','architectures'], ['compatibility','compatibility'], ['officialUrl','officialUrl'], ['lastVerified','lastVerified'] ],
    os: [ ['family','family'], ['version','version'], ['build','build'], ['channel','channel'], ['releaseDate','releaseDate'], ['architecture','architecture'], ['supportUntil','supportUntil'], ['requirements','requirements'], ['officialUrl','officialUrl'], ['lastVerified','lastVerified'] ]
  };
  const fieldLabels = {
    ar: { publisher:'الناشر', version:'الإصدار', releaseDate:'تاريخ الإصدار', license:'الترخيص', platforms:'الأنظمة', architectures:'المعمارية', requirements:'المتطلبات', officialUrl:'المصدر الرسمي', lastVerified:'آخر تحقق', manufacturer:'الشركة المصنعة', device:'الجهاز', driverName:'اسم حزمة التعريف', fileSize:'حجم الملف', operatingSystems:'أنظمة التشغيل', compatibility:'التوافق كما ورد في المصدر', family:'عائلة النظام', build:'البناء', channel:'القناة', supportUntil:'نهاية الدعم' },
    en: { publisher:'Publisher', version:'Version', releaseDate:'Release date', license:'License', platforms:'Platforms', architectures:'Architectures', requirements:'Requirements', officialUrl:'Official source', lastVerified:'Last verified', manufacturer:'Manufacturer', device:'Device', driverName:'Driver package', fileSize:'File size', operatingSystems:'Operating systems', compatibility:'Compatibility as listed by source', family:'OS family', build:'Build', channel:'Channel', supportUntil:'End of support' }
  };
  function collection(type) {
    const p4 = window.FUNCTIVO_PHASE4 || {};
    if (type === 'software') return p4.software || [];
    if (type === 'driver') return p4.drivers || [];
    return p4.operatingSystems || [];
  }
  function displayValue(item, field, type) {
    let value = item[field];
    if (state.language === 'ar' && typeof item[`${field}Ar`] === 'string') value = item[`${field}Ar`];
    if (state.language === 'en' && typeof item[`${field}En`] === 'string') value = item[`${field}En`];
    if (Array.isArray(value)) return value.join('، ');
    if (value && typeof value === 'object') return JSON.stringify(value);
    if (field === 'officialUrl' && typeof value === 'string' && /^https:\/\//i.test(value)) return value;
    return value == null || value === '' ? t('missing') : String(value);
  }
  function renderComparePicker() {
    const type = $('#compareType').value || 'software';
    const items = collection(type);
    const picker = $('#comparePicker');
    const selected = state.compare.filter(entry => entry.type === type);
    if (!items.length) { picker.innerHTML = `<p class="phase10-empty-note">${escapeHtml(t('noItems'))}</p>`; renderCompareResult(); return; }
    picker.innerHTML = items.map(item => {
      const title = state.language === 'en' ? (item.titleEn || item.title) : item.title;
      const checked = selected.some(entry => entry.id === item.id);
      const disabled = !checked && selected.length >= 4;
      const sub = item.version ? `${item.version} · ${item.releaseDate || item.lastVerified || ''}` : (item.manufacturer || item.publisher || item.family || '');
      return `<label class="phase10-compare-option ${disabled ? 'disabled' : ''}"><input type="checkbox" data-compare-id="${escapeHtml(item.id)}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}><span><b>${escapeHtml(title)}</b><small>${escapeHtml(sub)}</small></span></label>`;
    }).join('');
    $('#compareSelectionCount').textContent = `${selected.length} / 4`;
    renderCompareResult();
  }
  function renderCompareResult() {
    const result = $('#compareResult');
    const type = $('#compareType').value || 'software';
    const selected = state.compare.filter(entry => entry.type === type).map(entry => collection(type).find(item => item.id === entry.id)).filter(Boolean);
    if (selected.length < 2) { result.innerHTML = `<p class="phase10-empty-note">${escapeHtml(t('choose'))}</p>`; return; }
    const fields = compareFields[type] || [];
    const headings = selected.map(item => state.language === 'en' ? (item.titleEn || item.title) : item.title);
    const thead = `<thead><tr><th>${state.language === 'en' ? 'Field' : 'الخاصية'}</th>${headings.map(value => `<th>${escapeHtml(value)}</th>`).join('')}</tr></thead>`;
    const rows = fields.map(([field]) => {
      const values = selected.map(item => {
        const value = displayValue(item, field, type);
        if (field === 'officialUrl' && /^https:\/\//i.test(value)) {
          const href = type === 'software'
            ? `software-release-notes.html?id=${encodeURIComponent(item.id)}&lang=${state.language}`
            : type === 'driver'
              ? `technical-update-center.html?type=driver&id=${encodeURIComponent(item.id)}&lang=${state.language}`
              : type === 'os'
                ? `technical-update-center.html?type=os&id=${encodeURIComponent(item.id)}&lang=${state.language}`
                : `record.html?id=${encodeURIComponent(item.id)}&type=${encodeURIComponent(item.type || '')}`;
          return `<a href="${href}">${state.language === 'en' ? 'Open Functivo details' : 'تفاصيل السجل داخل Functivo'} →</a>`;
        }
        return escapeHtml(value);
      });
      return `<tr><th>${escapeHtml(fieldLabels[state.language][field] || field)}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`;
    }).join('');
    result.innerHTML = `<table class="phase10-compare-table"><thead>${thead.slice('<thead>'.length, -'</thead>'.length)}</thead><tbody>${rows}</tbody></table>`;
  }

  $('#relationshipGraph').addEventListener('click', event => {
    const group = event.target.closest('[data-node-id]');
    if (!group) return;
    state.selected = group.getAttribute('data-node-id');
    renderGraphOptions($('#graphSearch').value || '');
    renderGraph();
  });
  $('#relationshipGraph').addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const group = event.target.closest('[data-node-id]');
    if (!group) return;
    event.preventDefault();
    state.selected = group.getAttribute('data-node-id');
    renderGraphOptions($('#graphSearch').value || '');
    renderGraph();
  });
  $('#explorerLanguage').addEventListener('click', () => {
    state.language = state.language === 'ar' ? 'en' : 'ar';
    const url = new URL(location.href); url.searchParams.set('lang', state.language); history.replaceState({}, '', url);
    applyLanguage();
  });
  $('#graphSearch').addEventListener('input', event => renderGraphOptions(event.target.value));
  $('#graphSelect').addEventListener('change', event => { state.selected = event.target.value; renderGraph(); });
  $('#compareType').addEventListener('change', () => { state.compare = []; renderComparePicker(); });
  $('#comparePicker').addEventListener('change', event => {
    const input = event.target.closest('[data-compare-id]'); if (!input) return;
    const type = $('#compareType').value;
    if (input.checked) {
      if (state.compare.filter(entry => entry.type === type).length >= 4) { input.checked = false; return; }
      state.compare = [...state.compare.filter(entry => entry.type !== type), { type, id: input.dataset.compareId }];
    } else state.compare = state.compare.filter(entry => !(entry.type === type && entry.id === input.dataset.compareId));
    renderComparePicker();
  });
  function switchTab(active) {
    const graph = active === 'graph';
    $('#graphPanel').hidden = !graph; $('#comparePanel').hidden = graph;
    $('#graphTab').classList.toggle('active', graph); $('#compareTab').classList.toggle('active', !graph);
    $('#graphTab').setAttribute('aria-selected', String(graph)); $('#compareTab').setAttribute('aria-selected', String(!graph));
  }
  $('#graphTab').addEventListener('click', () => switchTab('graph'));
  $('#compareTab').addEventListener('click', () => switchTab('compare'));
  $('#explorerYear').textContent = String(new Date().getFullYear());
  applyLanguage();
})();

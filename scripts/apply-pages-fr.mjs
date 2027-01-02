import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

// 1. Update src/pages.js
const pagesPath = path.join(root, "src/pages.js");
let pagesContent = fs.readFileSync(pagesPath, "utf8");

// Add jurisdiction support for fr
pagesContent = pagesContent.replace(
  'state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.jurisdictionMap?.[profile.jurisdiction]',
  'state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.jurisdictionMap?.[profile.jurisdiction]||(!/[\\u0600-\\u06FF]/.test(profile.jurisdiction)?profile.jurisdiction:"")):state.lang==="fr"?(window.FUNCTIVO_RECORDS_FR?.jurisdictionMap?.[profile.jurisdiction]'
);

// Add limitations support for fr
pagesContent = pagesContent.replace(
  'state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.limitations?.[profile.limitations.en]||profile.limitations.es||profile.limitations.en)',
  'state.lang==="fr"?(window.FUNCTIVO_RECORDS_FR?.limitations?.[profile.limitations.en]||profile.limitations.fr||profile.limitations.en):state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.limitations?.[profile.limitations.en]||profile.limitations.es||profile.limitations.en)'
);

// Add revisions & revStatus for fr
pagesContent = pagesContent.replace(
  'const esRev=state.lang==="es"?window.FUNCTIVO_RECORDS_ES?.revisionsById?.[x.id]?.[rev.code||rev.id]:null;',
  'const frRev=state.lang==="fr"?window.FUNCTIVO_RECORDS_FR?.revisionsById?.[x.id]?.[rev.code||rev.id]:null;const esRev=state.lang==="es"?window.FUNCTIVO_RECORDS_ES?.revisionsById?.[x.id]?.[rev.code||rev.id]:null;'
);
pagesContent = pagesContent.replace(
  'const revStatus=state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.translateRevisionStatus?.(rev.status)||rev.status):rev.status;',
  'const revStatus=state.lang==="fr"?(window.FUNCTIVO_RECORDS_FR?.translateRevisionStatus?.(rev.status)||rev.status):state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.translateRevisionStatus?.(rev.status)||rev.status):rev.status;'
);

// Add fieldLabels & factValues for fr
pagesContent = pagesContent.replace(
  'state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.translateFieldLabel?.(field.labelEn,field.label)||local(field,"label","labelEn")):local(field,"label","labelEn")',
  'state.lang==="fr"?(window.FUNCTIVO_RECORDS_FR?.translateFieldLabel?.(field.labelEn,field.label)||local(field,"label","labelEn")):state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.translateFieldLabel?.(field.labelEn,field.label)||local(field,"label","labelEn")):local(field,"label","labelEn")'
);
pagesContent = pagesContent.replace(
  'state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.translateFactValue?.(field.valueEn,field.value)||local(field,"value","valueEn")):local(field,"value","valueEn")',
  'state.lang==="fr"?(window.FUNCTIVO_RECORDS_FR?.translateFactValue?.(field.valueEn,field.value)||local(field,"value","valueEn")):state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.translateFactValue?.(field.valueEn,field.value)||local(field,"value","valueEn")):local(field,"value","valueEn")'
);

// Add publicationNotice for fr
pagesContent = pagesContent.replace(
  'state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.publicationNotice||notice.es||notice.en)',
  'state.lang==="fr"?(window.FUNCTIVO_RECORDS_FR?.publicationNotice||notice.fr||notice.en):state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.publicationNotice||notice.es||notice.en)'
);

// Add sectionTitleMap for fr
pagesContent = pagesContent.replace(
  'const esSec=state.lang==="es"?window.FUNCTIVO_RECORDS_ES?.sectionsById?.[x.id]?.[sectionIdx]:null;',
  'const frSec=state.lang==="fr"?window.FUNCTIVO_RECORDS_FR?.sectionsById?.[x.id]?.[sectionIdx]:null;const esSec=state.lang==="es"?window.FUNCTIVO_RECORDS_ES?.sectionsById?.[x.id]?.[sectionIdx]:null;'
);
pagesContent = pagesContent.replace(
  '${bidiEsc(esSec?.title||(state.lang==="es"&&window.FUNCTIVO_RECORDS_ES?.sectionTitleMap?.[section.titleEn||section.title])||local(section,"title","titleEn"))}',
  '${bidiEsc(frSec?.title||esSec?.title||((state.lang==="fr"||state.lang==="es")&&window.FUNCTIVO_RECORDS_FR?.sectionTitleMap?.[section.titleEn||section.title])||((state.lang==="es")&&window.FUNCTIVO_RECORDS_ES?.sectionTitleMap?.[section.titleEn||section.title])||local(section,"title","titleEn"))}'
);

// Add sourceUsedForMap for fr
pagesContent = pagesContent.replace(
  'state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.translateSourceUsedFor?.(src.usedForEn,src.usedFor)||src.usedForEs||SOURCE_USED_FOR_FALLBACK.es)',
  'state.lang==="fr"?(window.FUNCTIVO_RECORDS_FR?.translateSourceUsedFor?.(src.usedForEn,src.usedFor)||src.usedForFr||SOURCE_USED_FOR_FALLBACK.fr):state.lang==="es"?(window.FUNCTIVO_RECORDS_ES?.translateSourceUsedFor?.(src.usedForEn,src.usedFor)||src.usedForEs||SOURCE_USED_FOR_FALLBACK.es)'
);

fs.writeFileSync(pagesPath, pagesContent, "utf8");
console.log("Updated src/pages.js successfully.");

// 2. Update src/phase4.js
const phase4Path = path.join(root, "src/phase4.js");
let phase4Content = fs.readFileSync(phase4Path, "utf8");

phase4Content = phase4Content.replace(
  'lang === "es" ? (item.architecturesEs || item.architecturesEn || item.architectures || [])',
  '(lang === "es" || lang === "fr") ? (item.architectureFr || item.architecturesFr || item.architecturesEs || item.architecturesEn || item.architectures || [])'
);
phase4Content = phase4Content.replace(
  'lang==="es"?(item.operatingSystemsEs||item.operatingSystems||[])',
  '(lang==="es"||lang==="fr")?(item.operatingSystemsFr||item.operatingSystemsEs||item.operatingSystems||[])'
);
phase4Content = phase4Content.replace(
  'lang === "es" ? (item.architectureEs || item.architecture)',
  '(lang === "es" || lang === "fr") ? (item.architectureFr || item.architectureEs || item.architecture) : item.architecture'
);

fs.writeFileSync(phase4Path, phase4Content, "utf8");
console.log("Updated src/phase4.js successfully.");

// 3. Update src/technical-update-center.js
const tcPath = path.join(root, "src/technical-update-center.js");
let tcContent = fs.readFileSync(tcPath, "utf8");

tcContent = tcContent.replace(
  'const en=lang==="en", es=lang==="es", fr=lang==="fr", de=lang==="de"',
  'const en=lang==="en", es=lang==="es", fr=lang==="fr", de=lang==="de"'
);
tcContent = tcContent.replace(
  'x.architectureEs||x.architecture',
  '(fr||es)?(x.architectureFr||x.architectureEs||x.architecture):(x.architecture)'
);
tcContent = tcContent.replace(
  'es?(x.architectureEs||x.architecture||[])',
  '(fr||es)?(x.architectureFr||x.architectureEs||x.architecture||[]):(x.architecture||[])'
);
tcContent = tcContent.replace(
  'es?(x.operatingSystemsEs||x.operatingSystems||[])',
  '(fr||es)?(x.operatingSystemsFr||x.operatingSystemsEs||x.operatingSystems||[]):(x.operatingSystems||[])'
);

fs.writeFileSync(tcPath, tcContent, "utf8");
console.log("Updated src/technical-update-center.js successfully.");

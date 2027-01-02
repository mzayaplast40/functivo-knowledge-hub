/* Phase 03 — type-aware structured data for reference records. */
(() => {
  "use strict";

  const FIELD_LABELS = Object.freeze({
    manufacturer: [/^manufacturer$/i, /^company$/i, /الشركة المصنعة/, /المُصنّع/],
    brand: [/^brand$/i, /العلامة التجارية/, /الشركة المالكة/],
    model: [/^model$/i, /الموديل/, /الطراز/],
    mpn: [/^mpn$/i, /product number/i, /رقم المنتج/, /رقم الموديل/, /part number/i],
    founded: [/^founded$/i, /تاريخ التأسيس/, /سنة التأسيس/]
  });

  function getField(record, key) {
    const patterns = FIELD_LABELS[key] || [];
    const match = (record.fields || []).find(field =>
      patterns.some(pattern => pattern.test(String(field.labelEn || "")) || pattern.test(String(field.label || "")))
    );
    return String(match?.valueEn || match?.value || "").trim();
  }

  function absoluteUrl(path, baseUrl) {
    if (!path || typeof path !== "string") return undefined;
    try {
      const url = new URL(path, baseUrl);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
    } catch {
      return undefined;
    }
  }

  function rightsClearedImage(image) {
    return Boolean(
      image && image.kind === "photograph" && image.generated === false &&
      image.publicDisplayAllowed === true &&
      ["cc0", "public-domain", "explicit-permission"].includes(image.reusePermissionType) &&
      typeof image.licenseEvidenceUrl === "string" && /^https:\/\//i.test(image.licenseEvidenceUrl)
    );
  }

  function schemaImage(record, baseUrl) {
    const image = record.image;
    if (!rightsClearedImage(image)) return undefined;
    return absoluteUrl(image.originalUrl || image.assetPath, baseUrl);
  }

  function schemaLogo(logo, baseUrl) {
    if (!logo || logo.publicDisplayAllowed !== true ||
        !["cc0", "public-domain", "explicit-permission"].includes(logo.reusePermissionType) ||
        typeof logo.licenseEvidenceUrl !== "string" || !/^https:\/\//i.test(logo.licenseEvidenceUrl)) return undefined;
    return absoluteUrl(logo.assetPath, baseUrl);
  }

  function foundedDate(record) {
    const explicit = String(record?.foundingDate || "").trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(explicit)) return explicit;
    const value = getField(record, "founded");
    if (!value) return undefined;
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return undefined;
    return parsed.toISOString().slice(0, 10);
  }

  function build(record, language, pageUrl) {
    if (!record || !["definition", "company", "brand", "device", "product"].includes(record.type)) {
      throw new TypeError("Unsupported Functivo reference record.");
    }

    const esEntry = language === "es" ? window.FUNCTIVO_RECORDS_ES?.byId?.[record.id] : null;
    const frEntry = language === "fr" ? window.FUNCTIVO_RECORDS_FR?.byId?.[record.id] : null;
    const deEntry = language === "de" ? window.FUNCTIVO_RECORDS_DE?.byId?.[record.id] : null;
    const itEntry = language === "it" ? window.FUNCTIVO_RECORDS_IT?.byId?.[record.id] : null;
    const ptEntry = language === "pt" ? window.FUNCTIVO_RECORDS_PT?.byId?.[record.id] : null;
    const ruEntry = language === "ru" ? window.FUNCTIVO_RECORDS_RU?.byId?.[record.id] : null;
    const zhEntry = language === "zh" ? window.FUNCTIVO_RECORDS_ZH?.byId?.[record.id] : null;
    const jaEntry = language === "ja" ? window.FUNCTIVO_RECORDS_JA?.byId?.[record.id] : null;
    const koEntry = language === "ko" ? window.FUNCTIVO_RECORDS_KO?.byId?.[record.id] : null;
    const hiEntry = language === "hi" ? window.FUNCTIVO_RECORDS_HI?.byId?.[record.id] : null;
    const bnEntry = language === "bn" ? window.FUNCTIVO_RECORDS_BN?.byId?.[record.id] : null;
    const trEntry = language === "tr" ? window.FUNCTIVO_RECORDS_TR?.byId?.[record.id] : null;
    const idEntry = language === "id" ? window.FUNCTIVO_RECORDS_ID?.byId?.[record.id] : null;
    const urEntry = language === "ur" ? window.FUNCTIVO_RECORDS_UR?.byId?.[record.id] : null;
    const title = language === "ur"
      ? (urEntry?.title || record.titleEn || record.title)
      : language === "id"
      ? (idEntry?.title || record.titleEn || record.title)
      : (language === "tr"
      ? (trEntry?.title || record.titleEn || record.title)
      : (language === "bn"
      ? (bnEntry?.title || record.titleEn || record.title)
      : (language === "hi"
        ? (hiEntry?.title || record.titleEn || record.title)
        : (language === "ko"
          ? (koEntry?.title || record.titleEn || record.title)
          : (language === "ja"
            ? (jaEntry?.title || record.titleEn || record.title)
            : (language === "zh"
              ? (zhEntry?.title || record.titleEn || record.title)
              : (language === "ru"
                ? (ruEntry?.title || record.titleEn || record.title)
                : (language === "pt"
                  ? (ptEntry?.title || record.titleEn || record.title)
                  : (language === "it"
                    ? (itEntry?.title || record.titleEn || record.title)
                    : (language === "de"
                      ? (deEntry?.title || record.titleEn || record.title)
                      : (language === "fr" ? (frEntry?.title || record.titleEn || record.title) : (language === "es" ? (esEntry?.title || record.titleEn || record.title) : (language === "en" ? record.titleEn : record.title)))))))))))));
    const description = language === "ur"
      ? (urEntry?.summary || record.summaryEn || record.summary)
      : language === "id"
      ? (idEntry?.summary || record.summaryEn || record.summary)
      : (language === "tr"
      ? (trEntry?.summary || record.summaryEn || record.summary)
      : (language === "bn"
      ? (bnEntry?.summary || record.summaryEn || record.summary)
      : (language === "hi"
        ? (hiEntry?.summary || record.summaryEn || record.summary)
        : (language === "ko"
          ? (koEntry?.summary || record.summaryEn || record.summary)
          : (language === "ja"
            ? (jaEntry?.summary || record.summaryEn || record.summary)
            : (language === "zh"
              ? (zhEntry?.summary || record.summaryEn || record.summary)
              : (language === "ru"
                ? (ruEntry?.summary || record.summaryEn || record.summary)
                : (language === "pt"
                  ? (ptEntry?.summary || record.summaryEn || record.summary)
                  : (language === "it"
                    ? (itEntry?.summary || record.summaryEn || record.summary)
                    : (language === "de"
                      ? (deEntry?.summary || record.summaryEn || record.summary)
                      : (language === "fr" ? (frEntry?.summary || record.summaryEn || record.summary) : (language === "es" ? (esEntry?.summary || record.summaryEn || record.summary) : (language === "en" ? record.summaryEn : record.summary)))))))))))));
    const entityUrl = absoluteUrl(record.primaryUrl, pageUrl) || pageUrl;
    const entityId = `${pageUrl.split("#")[0]}#entity`;
    const schema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": title,
      "description": description,
      "url": pageUrl,
      "mainEntityOfPage": pageUrl,
      "inLanguage": language === "ur" ? "ur" : (language === "id" ? "id" : (language === "tr" ? "tr" : (language === "bn" ? "bn" : (language === "hi" ? "hi" : (language === "ko" ? "ko" : (language === "ja" ? "ja" : (language === "zh" ? "zh" : (language === "ru" ? "ru" : (language === "pt" ? "pt" : (language === "it" ? "it" : (language === "de" ? "de" : (language === "fr" ? "fr" : (language === "es" ? "es" : (language === "en" ? "en" : "ar"))))))))))))))
    };

    if (record.type === "definition") {
      schema.mainEntity = {
        "@type": "DefinedTerm",
        "@id": entityId,
        name: title,
        description,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Functivo Knowledge Hub",
          url: absoluteUrl("catalog.html?type=definition", pageUrl)
        },
        url: pageUrl
      };
    } else if (record.type === "company") {
      const entity = {
        "@type": "Organization",
        "@id": entityId,
        name: title,
        description,
        url: entityUrl,
        sameAs: record.primaryUrl ? [entityUrl] : undefined
      };
      const logo = schemaLogo(record.brandLogo, pageUrl);
      const established = foundedDate(record);
      if (logo) entity.logo = logo;
      if (established) entity.foundingDate = established;
      schema.mainEntity = entity;
    } else if (record.type === "brand") {
      const entity = {
        "@type": "Brand",
        "@id": entityId,
        name: title,
        description,
        url: entityUrl
      };
      const logo = schemaLogo(record.brandLogo, pageUrl);
      if (logo) entity.logo = logo;
      schema.mainEntity = entity;
    } else {
      const manufacturer = getField(record, "manufacturer");
      const brand = getField(record, "brand");
      const model = getField(record, "model");
      const mpn = getField(record, "mpn");
      const entity = {
        "@type": "Product",
        "@id": entityId,
        name: title,
        description,
        url: entityUrl,
        category: record.type === "device" ? "Device" : "Product"
      };
      if (manufacturer) entity.manufacturer = { "@type": "Organization", name: manufacturer };
      if (brand) entity.brand = { "@type": "Brand", name: brand };
      if (model) entity.model = model;
      if (mpn) entity.mpn = mpn;
      const image = schemaImage(record, pageUrl);
      if (image) entity.image = image;
      if (Array.isArray(record.fields) && record.fields.length) {
        entity.additionalProperty = record.fields.map(field => ({
          "@type": "PropertyValue",
          name: language === "ar" ? field.label : language === "ru" ? (window.FUNCTIVO_RECORDS_RU?.translateFieldLabel?.(field.labelEn, field.label) || field.labelEn || field.label) : language === "es" ? (window.FUNCTIVO_RECORDS_ES?.translateFieldLabel?.(field.labelEn, field.label) || field.labelEn || field.label) : (field.labelEn || field.label),
          value: language === "ar" ? field.value : language === "ru" ? (window.FUNCTIVO_RECORDS_RU?.translateFactValue?.(field.valueEn, field.value) || field.valueEn || field.value) : language === "es" ? (window.FUNCTIVO_RECORDS_ES?.translateFactValue?.(field.valueEn, field.value) || field.valueEn || field.value) : (field.valueEn || field.value)
        })).filter(field => field.name && field.value);
      }
      schema.mainEntity = entity;
    }

    return schema;
  }

  window.FUNCTIVO_RECORD_SCHEMA = Object.freeze({ build });
})();

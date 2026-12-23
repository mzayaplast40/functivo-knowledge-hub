(() => {
  "use strict";

  const CONTENT_STATUSES = Object.freeze([
    "Draft",
    "In Review",
    "Approved",
    "Published",
    "Needs Update",
    "Archived"
  ]);

  const COMPATIBILITY_STATUSES = Object.freeze([
    "listed-by-vendor",
    "os-selector",
    "verified",
    "compatible",
    "partial",
    "incompatible",
    "deprecated",
    "unknown"
  ]);

  const SOURCE_STATUSES = Object.freeze([
    "official",
    "academic",
    "primary",
    "independent",
    "reference",
    "archive",
    "secondary"
  ]);

  const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const ID_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9._:-]{1,159}$/;
  const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
  const ISO_DATETIME_PATTERN = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z)?$/;
  const HTTPS_URL_PATTERN = /^https:\/\/[^\s]+$/i;

  const SCHEMAS = Object.freeze({
    Definition: Object.freeze({
      name: "Definition",
      recordType: "definition",
      collection: "records",
      required: Object.freeze(["id", "slug", "type", "category", "title", "titleEn", "summary", "summaryEn", "description", "descriptionEn", "sources", "lastVerified", "contentStatus"]),
      recommended: Object.freeze(["lastReviewedAt", "verificationStatus", "createdAt", "updatedAt", "relatedIds", "sections", "fields", "aliases", "tags"]),
      minSources: 2,
      releaseDateField: "releaseDate",
      verificationDateField: "lastVerified"
    }),
    Company: Object.freeze({
      name: "Company",
      recordType: "company",
      collection: "records",
      required: Object.freeze(["id", "slug", "type", "category", "title", "titleEn", "summary", "summaryEn", "sources", "lastVerified", "contentStatus"]),
      recommended: Object.freeze(["lastReviewedAt", "verificationStatus", "releaseDate", "createdAt", "updatedAt", "primaryUrl", "relatedIds", "sections", "fields", "image"]),
      minSources: 1,
      releaseDateField: "releaseDate",
      verificationDateField: "lastVerified"
    }),
    Brand: Object.freeze({
      name: "Brand",
      recordType: "brand",
      collection: "records",
      required: Object.freeze(["id", "slug", "type", "category", "title", "titleEn", "summary", "summaryEn", "sources", "lastVerified", "contentStatus"]),
      recommended: Object.freeze(["lastReviewedAt", "verificationStatus", "releaseDate", "createdAt", "updatedAt", "primaryUrl", "relatedIds", "sections", "fields", "image"]),
      minSources: 1,
      releaseDateField: "releaseDate",
      verificationDateField: "lastVerified"
    }),
    Device: Object.freeze({
      name: "Device",
      recordType: "device",
      collection: "records",
      required: Object.freeze(["id", "slug", "type", "category", "title", "titleEn", "summary", "summaryEn", "sources", "lastVerified", "contentStatus"]),
      recommended: Object.freeze(["lastReviewedAt", "verificationStatus", "releaseDate", "createdAt", "updatedAt", "primaryUrl", "relatedIds", "sections", "fields", "image", "imageGallery"]),
      minSources: 1,
      releaseDateField: "releaseDate",
      verificationDateField: "lastVerified"
    }),
    Product: Object.freeze({
      name: "Product",
      recordType: "product",
      collection: "records",
      required: Object.freeze(["id", "slug", "type", "category", "title", "titleEn", "summary", "summaryEn", "sources", "lastVerified", "contentStatus"]),
      recommended: Object.freeze(["lastReviewedAt", "verificationStatus", "releaseDate", "createdAt", "updatedAt", "primaryUrl", "relatedIds", "sections", "fields", "image", "imageGallery"]),
      minSources: 1,
      releaseDateField: "releaseDate",
      verificationDateField: "lastVerified"
    }),
    DriverPackage: Object.freeze({
      name: "DriverPackage",
      recordType: "driver",
      collection: "phase4.drivers",
      required: Object.freeze(["id", "type", "category", "title", "titleEn", "summary", "summaryEn", "driverName", "driverNameEn", "device", "deviceEn", "manufacturer", "manufacturerEn", "version", "architectures", "operatingSystems", "officialUrl", "lastVerified", "sources", "status"]),
      recommended: Object.freeze(["releaseDate", "contentStatus", "verificationStatus", "slug", "sha256", "checksum"]),
      minSources: 1,
      releaseDateField: "releaseDate",
      verificationDateField: "lastVerified"
    }),
    Software: Object.freeze({
      name: "Software",
      recordType: "software",
      collection: "phase4.software",
      required: Object.freeze(["id", "type", "category", "title", "titleEn", "summary", "summaryEn", "version", "publisher", "publisherEn", "license", "licenseEn", "platforms", "architectures", "officialUrl", "releaseDate", "lastVerified", "sources", "status"]),
      recommended: Object.freeze(["contentStatus", "verificationStatus", "slug", "sha256", "checksum"]),
      minSources: 1,
      releaseDateField: "releaseDate",
      verificationDateField: "lastVerified"
    }),
    OperatingSystemRelease: Object.freeze({
      name: "OperatingSystemRelease",
      recordType: "os",
      collection: "phase4.operatingSystems",
      required: Object.freeze(["id", "type", "category", "title", "titleEn", "summary", "summaryEn", "family", "familyEn", "version", "build", "channel", "architecture", "officialUrl", "releaseDate", "lastVerified", "supportUntil", "sources", "status"]),
      recommended: Object.freeze(["contentStatus", "verificationStatus", "slug", "latestUpdate", "latestUpdateUrl"]),
      minSources: 1,
      releaseDateField: "releaseDate",
      verificationDateField: "lastVerified"
    }),
    Source: Object.freeze({
      name: "Source",
      recordType: "source",
      collection: "embedded.sources",
      required: Object.freeze(["title", "publisher", "url", "verifiedAt"]),
      recommended: Object.freeze(["id", "status", "usedFor", "accessedAt", "sourceType", "license"]),
      minSources: 0,
      releaseDateField: "publishedAt",
      verificationDateField: "verifiedAt"
    }),
    CompatibilityRelation: Object.freeze({
      name: "CompatibilityRelation",
      recordType: "compatibility",
      collection: "phase4.compatibility",
      required: Object.freeze(["id", "driverId", "device", "operatingSystem", "architecture", "status", "sourceUrl", "verifiedAt"]),
      recommended: Object.freeze(["osId", "sources", "contentStatus", "verificationStatus", "lastVerified"]),
      minSources: 0,
      releaseDateField: null,
      verificationDateField: "verifiedAt"
    })
  });

  const OS_UPDATE_EXTENSION = Object.freeze({
    name: "OSUpdate",
    recordType: "os-update",
    collection: "phase4.osUpdates",
    required: Object.freeze(["id", "updateId", "family", "familyEn", "title", "titleEn", "summary", "summaryEn", "publishedOn", "lastVerified", "officialUrl", "osReleaseIds", "sources", "status"]),
    recommended: Object.freeze(["contentStatus", "verificationStatus", "slug"]),
    minSources: 1,
    releaseDateField: "publishedOn",
    verificationDateField: "lastVerified"
  });

  const TYPE_TO_SCHEMA = Object.freeze({
    definition: "Definition",
    company: "Company",
    brand: "Brand",
    device: "Device",
    product: "Product",
    driver: "DriverPackage",
    software: "Software",
    os: "OperatingSystemRelease",
    source: "Source",
    compatibility: "CompatibilityRelation"
  });

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function isValidDateOnly(value) {
    if (typeof value !== "string" || !DATE_ONLY_PATTERN.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }

  function isValidIsoOrDate(value) {
    if (isValidDateOnly(value)) return true;
    if (typeof value !== "string" || !ISO_DATETIME_PATTERN.test(value)) return false;
    const parsed = new Date(value);
    return Number.isFinite(parsed.getTime());
  }

  function isHttpsUrl(value) {
    if (typeof value !== "string" || !HTTPS_URL_PATTERN.test(value.trim())) return false;
    try {
      const parsed = new URL(value.trim());
      return parsed.protocol === "https:" && Boolean(parsed.hostname);
    } catch {
      return false;
    }
  }

  function isFieldPresent(value) {
    if (value === undefined || value === null) return false;
    if (typeof value === "string") return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
  }

  function makeIssue(code, field, message, entityId) {
    return { code, field, message, entityId: entityId || null };
  }

  function validateSource(source, { parentId = null, requireRecordMeta = false } = {}) {
    const errors = [];
    const warnings = [];
    if (!source || typeof source !== "object" || Array.isArray(source)) {
      errors.push(makeIssue("INVALID_SOURCE", "sources", "Source entry must be an object.", parentId));
      return { valid: false, errors, warnings };
    }
    for (const field of SCHEMAS.Source.required) {
      if (!isFieldPresent(source[field])) {
        errors.push(makeIssue("MISSING_SOURCE_FIELD", field, `Source is missing required field: ${field}`, parentId));
      }
    }
    if (isFieldPresent(source.url) && !isHttpsUrl(source.url)) {
      errors.push(makeIssue("INVALID_SOURCE_URL", "url", "Source URL must use HTTPS.", parentId));
    }
    if (isFieldPresent(source.verifiedAt) && !isValidDateOnly(source.verifiedAt)) {
      errors.push(makeIssue("INVALID_SOURCE_DATE", "verifiedAt", "Source verifiedAt must use YYYY-MM-DD format.", parentId));
    }
    if (isFieldPresent(source.publishedAt) && !isValidDateOnly(source.publishedAt)) {
      errors.push(makeIssue("INVALID_SOURCE_DATE", "publishedAt", "Source publishedAt must use YYYY-MM-DD format.", parentId));
    }
    if (requireRecordMeta) {
      for (const field of ["id", "status", "usedFor"]) {
        if (!isFieldPresent(source[field])) {
          errors.push(makeIssue("MISSING_SOURCE_META", field, `Knowledge record source is missing: ${field}`, parentId));
        }
      }
      if (isFieldPresent(source.status) && !SOURCE_STATUSES.includes(source.status)) {
        warnings.push(makeIssue("UNKNOWN_SOURCE_STATUS", "status", `Unrecognized source status: ${source.status}`, parentId));
      }
    }
    for (const field of ["accessedAt", "sourceType", "license"]) {
      if (!isFieldPresent(source[field])) {
        warnings.push(makeIssue("SOURCE_GAP", field, `Optional governance field missing on source: ${field}`, parentId));
      }
    }
    return { valid: errors.length === 0, errors, warnings };
  }

  function resolveSchema(schemaNameOrType) {
    if (SCHEMAS[schemaNameOrType]) return SCHEMAS[schemaNameOrType];
    if (schemaNameOrType === "OSUpdate" || schemaNameOrType === "os-update") return OS_UPDATE_EXTENSION;
    const mapped = TYPE_TO_SCHEMA[schemaNameOrType];
    return mapped ? SCHEMAS[mapped] : null;
  }

  function validateRecord(record, schemaNameOrType, context = {}) {
    const entityId = record && typeof record === "object" ? (record.id || record.slug || null) : null;
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      return {
        valid: false,
        schema: null,
        errors: [makeIssue("INVALID_RECORD", "record", "Record must be an object.", entityId)],
        warnings: []
      };
    }

    const schema = resolveSchema(schemaNameOrType || record.type);
    if (!schema) {
      return {
        valid: false,
        schema: null,
        errors: [makeIssue("UNKNOWN_SCHEMA", "type", `Unknown record schema/type: ${String(schemaNameOrType || record.type)}`, entityId)],
        warnings: []
      };
    }

    if (schema.name === "Source") {
      const result = validateSource(record, { parentId: context.parentId || null, requireRecordMeta: context.requireRecordMeta === true });
      return { ...result, schema: schema.name };
    }

    const errors = [];
    const warnings = [];

    for (const field of schema.required) {
      if (!isFieldPresent(record[field])) {
        errors.push(makeIssue("MISSING_REQUIRED", field, `${schema.name} is missing required field: ${field}`, entityId));
      }
    }

    if (isFieldPresent(record.id) && !ID_PATTERN.test(String(record.id))) {
      errors.push(makeIssue("INVALID_ID", "id", `Invalid stable id: ${String(record.id)}`, entityId));
    }

    if (schema.required.includes("slug") || isFieldPresent(record.slug)) {
      if (!SLUG_PATTERN.test(String(record.slug || ""))) {
        errors.push(makeIssue("INVALID_SLUG", "slug", `Invalid URL slug: ${String(record.slug)}`, entityId));
      }
    }

    if (isFieldPresent(record.contentStatus) && !CONTENT_STATUSES.includes(record.contentStatus)) {
      errors.push(makeIssue("INVALID_CONTENT_STATUS", "contentStatus", `Invalid contentStatus: ${String(record.contentStatus)}`, entityId));
    }

    if (isFieldPresent(record.officialUrl) && !isHttpsUrl(record.officialUrl)) {
      errors.push(makeIssue("INVALID_URL", "officialUrl", "officialUrl must use HTTPS.", entityId));
    }

    if (isFieldPresent(record.sourceUrl) && !isHttpsUrl(record.sourceUrl)) {
      errors.push(makeIssue("INVALID_URL", "sourceUrl", "sourceUrl must use HTTPS.", entityId));
    }

    if (schema.releaseDateField && isFieldPresent(record[schema.releaseDateField])) {
      if (!isValidDateOnly(record[schema.releaseDateField])) {
        errors.push(makeIssue("INVALID_RELEASE_DATE", schema.releaseDateField, `${schema.releaseDateField} must use YYYY-MM-DD format.`, entityId));
      }
    }

    if (schema.verificationDateField && isFieldPresent(record[schema.verificationDateField])) {
      if (!isValidDateOnly(record[schema.verificationDateField])) {
        errors.push(makeIssue("INVALID_VERIFICATION_DATE", schema.verificationDateField, `${schema.verificationDateField} must use YYYY-MM-DD format.`, entityId));
      }
    }

    // Ensure releaseDate and lastVerified remain distinct fields and are not collapsed.
    if (schema.releaseDateField && schema.verificationDateField && schema.releaseDateField === schema.verificationDateField) {
      errors.push(makeIssue("DATE_FIELDS_COLLAPSED", schema.releaseDateField, "Release date and verification date must be separate fields.", entityId));
    }

    if (isFieldPresent(record.lastReviewedAt) && !isValidIsoOrDate(record.lastReviewedAt)) {
      errors.push(makeIssue("INVALID_REVIEW_DATE", "lastReviewedAt", "lastReviewedAt must be a valid ISO date or YYYY-MM-DD.", entityId));
    }

    if (schema.minSources > 0) {
      const sources = Array.isArray(record.sources) ? record.sources : [];
      if (sources.length < schema.minSources) {
        errors.push(makeIssue("INSUFFICIENT_SOURCES", "sources", `${schema.name} requires at least ${schema.minSources} documented source(s).`, entityId));
      }
      const isKnowledgeRecord = schema.collection === "records";
      for (const source of sources) {
        const res = validateSource(source, { parentId: entityId, requireRecordMeta: isKnowledgeRecord });
        errors.push(...res.errors);
        warnings.push(...res.warnings);
      }
    }

    if (schema.name === "CompatibilityRelation") {
      if (isFieldPresent(record.status) && !COMPATIBILITY_STATUSES.includes(record.status)) {
        errors.push(makeIssue("INVALID_COMPAT_STATUS", "status", `Invalid compatibility status: ${String(record.status)}`, entityId));
      }
      if (context.driverIds instanceof Set && isFieldPresent(record.driverId) && !context.driverIds.has(record.driverId)) {
        errors.push(makeIssue("DANGLING_DRIVER_REF", "driverId", `driverId not found in drivers collection: ${record.driverId}`, entityId));
      }
      if (record.osId === null || record.osId === undefined || record.osId === "") {
        warnings.push(makeIssue("UNLINKED_OS_ID", "osId", "CompatibilityRelation has no linked osId (vendor scope text only).", entityId));
      } else if (context.osIds instanceof Set && !context.osIds.has(record.osId)) {
        errors.push(makeIssue("DANGLING_OS_REF", "osId", `osId not found in operatingSystems collection: ${record.osId}`, entityId));
      }
    }

    for (const field of schema.recommended) {
      if (!isFieldPresent(record[field])) {
        warnings.push(makeIssue("GOVERNANCE_GAP", field, `Recommended field missing on ${schema.name}: ${field}`, entityId));
      }
    }

    return { valid: errors.length === 0, schema: schema.name, errors, warnings };
  }

  function validateCollection(items, schemaNameOrType, context = {}) {
    const errors = [];
    const warnings = [];
    if (!Array.isArray(items)) {
      return {
        valid: false,
        count: 0,
        errors: [makeIssue("INVALID_COLLECTION", String(schemaNameOrType), "Collection must be an array.", null)],
        warnings: []
      };
    }
    const seenIds = new Set();
    const seenSlugs = new Set();
    for (const item of items) {
      const result = validateRecord(item, schemaNameOrType || item?.type, context);
      errors.push(...result.errors);
      warnings.push(...result.warnings);
      if (item && typeof item === "object") {
        if (isNonEmptyString(item.id)) {
          if (seenIds.has(item.id)) {
            errors.push(makeIssue("DUPLICATE_ID", "id", `Duplicate id: ${item.id}`, item.id));
          } else {
            seenIds.add(item.id);
          }
        }
        if (isNonEmptyString(item.slug)) {
          if (seenSlugs.has(item.slug)) {
            errors.push(makeIssue("DUPLICATE_SLUG", "slug", `Duplicate slug: ${item.slug}`, item.id || item.slug));
          } else {
            seenSlugs.add(item.slug);
          }
        }
      }
    }
    return { valid: errors.length === 0, count: items.length, errors, warnings };
  }

  function summarizeGaps(warnings) {
    const counts = {};
    for (const warning of warnings) {
      const key = `${warning.code}:${warning.field}`;
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }

  function validateAllDatasets({ records = [], phase4 = {}, osUpdates = null } = {}) {
    const drivers = Array.isArray(phase4.drivers) ? phase4.drivers : [];
    const software = Array.isArray(phase4.software) ? phase4.software : [];
    const operatingSystems = Array.isArray(phase4.operatingSystems) ? phase4.operatingSystems : [];
    const compatibility = Array.isArray(phase4.compatibility) ? phase4.compatibility : [];
    const updates = Array.isArray(osUpdates) ? osUpdates : (Array.isArray(phase4.osUpdates) ? phase4.osUpdates : []);

    const driverIds = new Set(drivers.map(item => item.id).filter(isNonEmptyString));
    const osIds = new Set(operatingSystems.map(item => item.id).filter(isNonEmptyString));

    const results = {
      records: validateCollection(records, null),
      software: validateCollection(software, "Software"),
      drivers: validateCollection(drivers, "DriverPackage"),
      operatingSystems: validateCollection(operatingSystems, "OperatingSystemRelease"),
      osUpdates: validateCollection(updates, "OSUpdate"),
      compatibility: validateCollection(compatibility, "CompatibilityRelation", { driverIds, osIds })
    };

    const allErrors = Object.values(results).flatMap(part => part.errors);
    const allWarnings = Object.values(results).flatMap(part => part.warnings);
    return {
      valid: allErrors.length === 0,
      results,
      errorCount: allErrors.length,
      warningCount: allWarnings.length,
      gapSummary: summarizeGaps(allWarnings)
    };
  }

  const api = Object.freeze({
    schemaVersion: 1,
    CONTENT_STATUSES,
    COMPATIBILITY_STATUSES,
    SOURCE_STATUSES,
    SCHEMAS,
    OS_UPDATE_EXTENSION,
    TYPE_TO_SCHEMA,
    isValidDateOnly,
    isValidIsoOrDate,
    isHttpsUrl,
    resolveSchema,
    validateSource,
    validateRecord,
    validateCollection,
    validateAllDatasets,
    summarizeGaps
  });

  if (typeof window !== "undefined" && window) {
    window.FUNCTIVO_DATA_SCHEMAS = api;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})();

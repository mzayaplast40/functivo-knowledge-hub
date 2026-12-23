(() => {
  "use strict";

  function isPublicRecord(record) {
    return Boolean(record && typeof record === "object" && record.contentStatus === "Published");
  }

  function filterPublicRecords(records) {
    return Array.isArray(records) ? records.filter(isPublicRecord) : [];
  }

  window.FUNCTIVO_CONTENT_POLICY = Object.freeze({
    isPublicRecord,
    filterPublicRecords
  });
})();

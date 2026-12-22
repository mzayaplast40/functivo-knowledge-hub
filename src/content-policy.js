/* Public content gate: only explicitly published records may be exposed to visitors. */
(() => {
  "use strict";
  window.FUNCTIVO_CONTENT_POLICY = Object.freeze({
    isPublicRecord(record) { return Boolean(record && record.contentStatus === "Published"); }
  });
})();

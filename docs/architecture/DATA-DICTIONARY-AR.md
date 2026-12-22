# قاموس بيانات المرحلة الأولى — Functivo Knowledge Hub

**المخطط:** `PHASE-01-KNOWLEDGE-CORE-SCHEMA.sql` (SQLite مرجعي للاختبار فقط).  
**ملاحظة:** لا يعني وجود الجداول أنها مطبقة أو متصلة بخادم.

## `fkh_core_entities` — الهوية المركزية

**الحقول:** `id, entity_type, canonical_slug, category_key, lifecycle_status, verification_status, primary_locale, revision, created_at, updated_at, verified_at, published_at, legacy_source, legacy_id`

**قواعد الاستخدام:** معرف ثابت؛ النوع؛ slug canonical؛ الحالة التحريرية والتحقق؛ تواريخ مستقلة؛ مرجع اختياري للسجل القديم.

## `fkh_core_translations` — ترجمة كل كيان حسب locale

**الحقول:** `id, entity_id, locale, slug, title, summary, body, coverage_state, workflow_status, direction, reviewer_role, reviewed_at, updated_at`

**قواعد الاستخدام:** قيد فريد لكل (entity_id, locale) ولكل (locale, slug). حالة التغطية منفصلة عن سير العمل.

## `fkh_core_sources` — سجل المصادر

**الحقول:** `id, source_name, source_url, source_type, publisher, published_at, source_updated_at, verified_at, accessed_at, license_text, reuse_permission, reuse_evidence_url, availability_status, editor_notes`

**قواعد الاستخدام:** يحفظ المصدر وحقوق الاستخدام وحالة الوصول والتحقق.

## `fkh_core_entity_sources` — ربط مصدر بسجل

**الحقول:** `entity_id, source_id, usage_note`

**قواعد الاستخدام:** علاقة many-to-many للمراجع العامة للسجل.

## `fkh_core_claims` — ادعاءات/حقائق ذرية

**الحقول:** `id, entity_id, field_path, value_json, verification_status, temporal_meaning, valid_from, valid_to, recorded_at`

**قواعد الاستخدام:** كل حقيقة مهمة قابلة للإسناد والتحقق والتأريخ.

## `fkh_core_claim_sources` — ربط الادعاء بالدليل

**الحقول:** `claim_id, source_id, support_type, accessed_at, note`

**قواعد الاستخدام:** يحدد ما إذا كان المصدر يؤيد أو يناقض أو يقدم سياقًا.

## `fkh_core_media_assets` — أصل وسيط

**الحقول:** `id, media_kind, asset_path, original_url, source_id, subject_entity_id, subject_match, generated, public_display_allowed, reuse_permission, license_name, license_evidence_url, attribution, width, height, mime_type, sha256, verified_at`

**قواعد الاستخدام:** حقوق وصلة أصلية ومطابقة موضوع وأبعاد وبصمة؛ لا يسمح العرض العام دون إذن مناسب.

## `fkh_core_entity_media` — ربط وسيط بكيان

**الحقول:** `entity_id, media_id, display_role, sort_order`

**قواعد الاستخدام:** يتيح استخدام أصل واحد بأكثر من دور مع الحفاظ على سجل حقوق مستقل.

## `fkh_core_relationships` — علاقات معرفة موجهة

**الحقول:** `id, source_entity_id, target_entity_id, relationship_type, verification_status, note, created_at`

**قواعد الاستخدام:** العلاقة معرفية وليست توافقًا تقنيًا؛ لا تقبل علاقة ذاتية.

## `fkh_core_relationship_sources` — مصادر العلاقة

**الحقول:** `relationship_id, source_id`

**قواعد الاستخدام:** مصادر تدعم علاقة بين كيانين.

## `fkh_core_related_content` — عرض المحتوى المرتبط

**الحقول:** `id, relationship_id, locale, display_label, display_note, display_order, visibility_status, created_at, updated_at`

**قواعد الاستخدام:** طبقة عرض تحريرية محلية اللغة فوق علاقة معرفية قائمة؛ لا تكرر طرفي العلاقة أو مصادرها. لا تُنشر إلا إذا كانت العلاقة الأساسية مؤكدة رسميًا أو مدعومة بمصادر مستقلة موثوقة. لكل علاقة سجل عرض واحد لكل لغة.

## `fkh_core_compatibility` — مصفوفة توافق

**الحقول:** `id, device_model_id, package_id, package_kind, operating_system_release_id, architecture, compatibility_status, conditions_json, verified_at, created_at`

**قواعد الاستخدام:** يفصل الجهاز والحزمة والنظام والمعمارية والشروط والحالة.

## `fkh_core_compatibility_sources` — أدلة التوافق

**الحقول:** `compatibility_id, source_id`

**قواعد الاستخدام:** مصادر الشركة المصنعة/الناشر للتوافق.

## `fkh_core_definition_details` — تفاصيل المصطلح

**الحقول:** `entity_id, original_term, domain, context, abbreviations_json, synonyms_json, long_definition, formula, unit, jurisdiction`

**قواعد الاستخدام:** قاموس مصطلحات مستقل.

## `fkh_core_company_details` — تفاصيل الشركة

**الحقول:** `entity_id, legal_name, trade_name, country_code, headquarters, official_website, parent_company_id, date_milestones_json`

**قواعد الاستخدام:** منفصل عن العلامة التجارية والمنتج.

## `fkh_core_brand_details` — تفاصيل العلامة

**الحقول:** `entity_id, official_name, owner_company_id, origin_country_code, official_website, brand_scope`

**قواعد الاستخدام:** يربط العلامة بمالكها القانوني دون دمج الكيانين.

## `fkh_core_organization_details` — تفاصيل المؤسسة

**الحقول:** `entity_id, official_name, organization_type, country_code, parent_organization_id`

**قواعد الاستخدام:** المنظمات والجهات والهيئات.

## `fkh_core_device_details` — تفاصيل الجهاز

**الحقول:** `entity_id, device_category, manufacturer_entity_id, product_family, region, announced_on, released_on, discontinued_on, specifications_json, official_support_url`

**قواعد الاستخدام:** معلومات على مستوى عائلة/نوع الجهاز.

## `fkh_core_product_details` — تفاصيل المنتج

**الحقول:** `entity_id, product_category, manufacturer_entity_id, brand_entity_id, product_family_id, mpn, sku, region, specifications_json, official_product_url`

**قواعد الاستخدام:** منتج تجاري مستقل.

## `fkh_core_device_model_details` — تفاصيل الموديل

**الحقول:** `entity_id, model_name, model_number, mpn, sku, device_category, manufacturer_entity_id, parent_device_id, region_variant, specifications_json, official_support_url`

**قواعد الاستخدام:** الموديل/المتغير المحدد الذي تربط به التعريفات والملحقات.

## `fkh_core_driver_package_details` — تفاصيل حزمة التعريف

**الحقول:** `entity_id, package_name, manufacturer_entity_id, version, release_date, file_name, size_bytes, publisher, signature_status, whql_status, package_kind, official_support_url`

**قواعد الاستخدام:** تعريف/Combo/Generic/Utility؛ لا يخلط مع Firmware.

## `fkh_core_firmware_details` — تفاصيل Firmware/BIOS

**الحقول:** `entity_id, firmware_kind, manufacturer_entity_id, version, release_date, file_name, size_bytes, official_support_url, vendor_warnings_json`

**قواعد الاستخدام:** Firmware وBIOS وUEFI في نوع مستقل.

## `fkh_core_software_details` — تفاصيل البرنامج

**الحقول:** `entity_id, software_category, developer_entity_id, official_website, license_type, platforms_json, architectures_json, languages_json, minimum_requirements_json`

**قواعد الاستخدام:** ملف البرنامج العام دون إصداراته.

## `fkh_core_software_release_details` — تفاصيل إصدار برنامج

**الحقول:** `entity_id, software_entity_id, version, release_channel, released_on, support_ends_on, release_notes_url, platforms_json, architectures_json, known_issues_json, security_advisory_ids_json`

**قواعد الاستخدام:** كل إصدار سجل مستقل مع قناته وتاريخه.

## `fkh_core_operating_system_details` — تفاصيل عائلة النظام

**الحقول:** `entity_id, family, vendor_entity_id, kernel_family, official_website, architectures_json`

**قواعد الاستخدام:** العائلة منفصلة عن إصدار النظام.

## `fkh_core_operating_system_release_details` — تفاصيل إصدار النظام

**الحقول:** `entity_id, operating_system_entity_id, version, build, edition, channel, architecture_json, announced_on, released_on, support_ends_on, hardware_requirements_json, known_issues_json`

**قواعد الاستخدام:** تاريخ ودورة دعم وقيود إصدار محدد.

## `fkh_core_os_update_details` — تفاصيل تحديث نظام

**الحقول:** `entity_id, operating_system_release_id, update_id, published_on, classification, withdrawn, supersedes_json, known_issues_json, affected_builds_json`

**قواعد الاستخدام:** تحديث/KB منفصل عن سجل الإصدار العام.

## `fkh_core_standard_details` — تفاصيل معيار/بروتوكول

**الحقول:** `entity_id, standard_kind, publisher_entity_id, standard_number, version, published_on, withdrawn_on, scope, official_url`

**قواعد الاستخدام:** معيار مع رقم إصدار وجهة ناشرة ونطاق.

## `fkh_core_article_details` — تفاصيل مقال/دليل

**الحقول:** `entity_id, article_kind, topic_domain, author_names_json, reviewer_role, reading_time_minutes, last_reviewed_on`

**قواعد الاستخدام:** مادة تحريرية قابلة للمراجعة.

## `fkh_core_country_details` — تفاصيل دولة

**الحقول:** `entity_id, iso2, iso3, official_name, capital_location_id, region, data_as_of`

**قواعد الاستخدام:** رموز دول موحدة وتاريخ بيانات.

## `fkh_core_location_details` — تفاصيل موقع

**الحقول:** `entity_id, location_kind, country_entity_id, parent_location_id, latitude, longitude, geographic_id, data_as_of`

**قواعد الاستخدام:** تقسيم جغرافي هرمي وبيانات مؤرخة.

## `fkh_core_person_details` — تفاصيل شخص

**الحقول:** `entity_id, official_name, public_role, birth_date, death_date, alternate_names_json`

**قواعد الاستخدام:** للأشخاص ضمن النطاق وبالحد الأدنى اللازم.

## `fkh_core_team_details` — تفاصيل فريق

**الحقول:** `entity_id, official_name, sport, country_entity_id, founded_on`

**قواعد الاستخدام:** الفرق الرياضية.

## `fkh_core_competition_details` — تفاصيل بطولة/منافسة

**الحقول:** `entity_id, official_name, sport, organizer_entity_id, season, start_on, end_on, rules_version, location_entity_id`

**قواعد الاستخدام:** موسم ومدة ولوائح ومكان.

## `fkh_core_revisions` — نسخ السجلات

**الحقول:** `id, entity_id, revision_number, snapshot_json, change_note, changed_by, created_at`

**قواعد الاستخدام:** نسخة استرجاع مستقلة لكل رقم مراجعة.

## `fkh_core_review_tasks` — مهام المراجعة

**الحقول:** `id, entity_id, submitted_by, assigned_to, decision, decision_note, created_at, resolved_at`

**قواعد الاستخدام:** فصل الكاتب والمراجع والناشر تشغيليًا.

## حالات القيم المشتركة

| المجموعة | القيم |
|---|---|
| حالة المحتوى | `draft`, `in_review`, `approved`, `published`, `needs_update`, `archived`, `rejected` |
| حالة التحقق | `confirmed_official`, `independently_supported`, `needs_review`, `historical`, `unverified` |
| تغطية الترجمة | `complete`, `partial`, `unavailable` |
| سير الترجمة | `draft`, `machine_draft`, `in_review`, `approved`, `rejected` |
| حق إعادة الاستخدام | `cc0`, `public_domain`, `explicit_permission`, `owned`, `licensed`, `editorial_reference_only`, `unknown`, `no_reuse` |
| حالة توفر المصدر | `reachable`, `not_checked`, `inaccessible`, `broken`, `retired`, `needs_recheck` |
| التوافق | `confirmed_vendor`, `conditional`, `unsupported`, `unverified` |

## قواعد الفهارس والقيود

- مفاتيح فريدة للمعرف وslug الكانوني، ولـ(locale, slug)، ولـ(entity, locale)، ولـ(entity, revision).
- مفاتيح أجنبية تمنع الترجمات والمصادر والعلاقات والتوافق اليتيمة.
- تحقق HTTPS للمصادر والروابط الرسمية.
- JSON validity لحقول القوائم والمواصفات والنسخ.
- تحقق من نوع الكيان قبل قبول صف التفاصيل الخاص به.
- لا تعرض الوسيط إلا بعد ثبوت حق إعادة الاستخدام.
- لا تعتبر حالة التوافق مؤكدة دون دليل مصدر.
- فهارس مستقلة للنوع والحالة وتاريخ التحديث والمراجعة واللغة والعلاقات والتوافق.


## `os_updates` — سجلات تحديث أنظمة التشغيل

كل تحديث سجل مستقل لا يدمج داخل سجل إصدار النظام. يشمل معرّف الناشر (مثل KB أو رقم إصدار Apple أو مستوى تصحيح Android)، والعائلة والتصنيف وتاريخ النشر والملخص والحالة والرابط الرسمي وتاريخ آخر تحقق.

- `os_update_releases`: يربط التحديث بإصدارات النظام المحددة والبناء ونسخة Edition ونطاق الانطباق.
- `os_update_changes`: يحفظ الميزات والإصلاحات والتحسينات والتغييرات الأمنية مع ترتيب العرض ومصدر كل تغيير.
- `os_update_known_issues`: يحفظ المشكلات المعروفة وحالتها وشدتها والحل عند توثيقه.
- `os_update_known_issue_releases`: يحدد الإصدارات والبنى ونسخ Edition المتأثرة بكل مشكلة؛ لا تعمم المشكلة على العائلة كلها.
- `os_update_source_links`: يربط سجل التحديث بمصادره الرسمية وما يثبته كل مصدر.

تحديثات Windows تستخدم KB والبناء عند وجودهما؛ Apple وAndroid وChromeOS وتوزيعات Linux تستخدم معرّفات الناشر الخاصة بها. لا يُفترض وجود رقم KB أو تاريخ نهاية دعم موحد لكل منصة.

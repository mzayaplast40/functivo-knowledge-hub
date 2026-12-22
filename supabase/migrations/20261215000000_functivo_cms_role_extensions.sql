-- Functivo Knowledge Hub — Phase 02 CMS role extensions.
-- Apply after 20261213000000_functivo_knowledge_identity_security.sql.
-- This file only extends the role enum. Keep it in a separate migration so
-- PostgreSQL can commit the new enum labels before later migrations use them.

begin;

alter type public.fkh_role add value if not exists 'content_manager';
alter type public.fkh_role add value if not exists 'content_translator';

commit;

import sqlite3
from pathlib import Path

root = Path(__file__).resolve().parents[1]
schema = (root / 'docs/database/PHASE-06-ADMIN-SCHEMA.sql').read_text(encoding='utf-8')
con = sqlite3.connect(':memory:')
con.execute('PRAGMA foreign_keys = ON')
con.executescript(schema)

tables = {row[0] for row in con.execute("SELECT name FROM sqlite_master WHERE type='table'")}
required = {
    'admin_users', 'knowledge_records', 'record_translations', 'source_references',
    'record_sources', 'media_assets', 'content_versions', 'editorial_reviews',
    'audit_events', 'search_analytics', 'outbound_click_events', 'link_reviews',
    'release_updates', 'admin_preferences'
}
assert required <= tables, f'missing tables: {required - tables}'

con.execute("INSERT INTO admin_users(id,email,display_name,role,status) VALUES('u1','owner@example.test','Owner','owner','active')")
con.execute("INSERT INTO knowledge_records(id,record_type,status,payload_json) VALUES('soft-1','software','published','{}')")
con.execute("INSERT INTO record_translations(record_id,locale,title) VALUES('soft-1','ar','برنامج تجريبي')")
con.execute("INSERT INTO content_versions(id,record_id,version_number,snapshot_json) VALUES('v1','soft-1',1,'{}')")
con.execute("INSERT INTO link_reviews(id,source_url,review_status) VALUES('l1','https://example.test','reachable')")
con.execute("INSERT INTO release_updates(id,record_id,version,title_ar,title_en,source_url) VALUES('r1','soft-1','1.0','تحديث','Update','https://example.test/releases')")

for statement, label in [
    ("INSERT INTO source_references(id,publisher,title,url) VALUES('bad-source','Bad','Bad','http://example.test')", 'source URL must require HTTPS'),
    ("INSERT INTO link_reviews(id,source_url,review_status) VALUES('bad-link','https://bad.test','unknown')", 'link status must use a declared value'),
    ("INSERT INTO release_updates(id,record_id,version,title_ar,title_en,source_url) VALUES('bad-update','soft-1','1','تحديث','Update','http://bad.test')", 'release source must require HTTPS'),
]:
    try:
        con.execute(statement)
    except sqlite3.IntegrityError:
        pass
    else:
        raise AssertionError(label)

print(f'PASS: {len(required)} reference tables created; record translations, version snapshots, link reviews and release updates accepted; HTTPS and enum constraints enforced.')

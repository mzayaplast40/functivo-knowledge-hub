#!/usr/bin/env python3
"""Validate the design-only SQLite community schema and its key constraints."""
from pathlib import Path
import sqlite3

ROOT = Path(__file__).resolve().parents[1]
SCHEMA = ROOT / "docs" / "database" / "PHASE-11-COMMUNITY-SCHEMA.sql"


def must_fail(connection, sql, label):
    try:
        connection.execute(sql)
    except sqlite3.IntegrityError:
        print(f"PASS {label}")
        return
    raise AssertionError(f"Expected integrity constraint to reject {label}")


def main():
    connection = sqlite3.connect(":memory:")
    connection.execute("PRAGMA foreign_keys = ON")
    connection.executescript(SCHEMA.read_text(encoding="utf-8"))

    connection.execute("INSERT INTO community_users(id,auth_provider,auth_subject,account_status) VALUES('u1','oidc','subject-1','active')")
    connection.execute("INSERT INTO community_users(id,auth_provider,auth_subject,account_status) VALUES('u2','oidc','subject-2','active')")
    connection.execute("INSERT INTO community_user_roles(user_id,role) VALUES('u1','member')")
    connection.execute("INSERT INTO community_user_roles(user_id,role) VALUES('u2','moderator')")
    connection.execute("INSERT INTO community_comments(id,content_kind,content_id,author_id,body,locale,status,published_at) VALUES('c1','topic','cloud-computing','u1','Useful explanation','en','published',CURRENT_TIMESTAMP)")
    connection.execute("INSERT INTO community_comments(id,content_kind,content_id,parent_comment_id,author_id,body,locale) VALUES('c2','topic','cloud-computing','c1','u2','Thank you','en')")
    print("PASS valid member, moderator, published comment and same-content reply")

    must_fail(connection, "INSERT INTO community_comments(id,content_kind,content_id,parent_comment_id,author_id,body,locale) VALUES('c3','topic','javascript','c1','u2','Cross-content reply','en')", "reply cannot target another content item")
    must_fail(connection, "INSERT INTO community_ratings(id,user_id,content_kind,content_id,rating) VALUES('r1','u1','topic','cloud-computing',6)", "rating must stay between one and five")
    connection.execute("INSERT INTO community_reactions(id,user_id,target_kind,target_id,reaction_type) VALUES('x1','u1','content','cloud-computing','like')")
    must_fail(connection, "INSERT INTO community_reactions(id,user_id,target_kind,target_id,reaction_type) VALUES('x2','u1','content','cloud-computing','like')", "duplicate reaction is rejected")
    must_fail(connection, "INSERT INTO community_user_roles(user_id,role) VALUES('u1','superadmin')", "unknown role is rejected")

    table_count = connection.execute("SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name LIKE 'community_%'").fetchone()[0]
    assert table_count == 14, table_count
    print(f"PASS {table_count} community schema tables created in an isolated in-memory database")
    connection.close()


if __name__ == "__main__":
    main()

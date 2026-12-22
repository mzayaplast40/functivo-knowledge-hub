# Phase 11 API Contract — Pre-launch

## Implemented endpoint

### `GET /api/community/status`

Returns safe readiness metadata only. It never returns authentication secrets, database connection strings, session tokens or user data.

Example shape:

```json
{
  "ok": true,
  "phase": 11,
  "state": "prelaunch",
  "requestedEnabled": false,
  "enabled": false,
  "launchBlocked": true,
  "prerequisites": {
    "authProviderConfigured": false,
    "databaseConfigured": false,
    "authenticationAdapterIntegrated": false,
    "secureSessionManagementIntegrated": false,
    "roleAuthorizationIntegrated": false,
    "persistentCommunityStorageIntegrated": false,
    "moderationWorkflowIntegrated": false
  },
  "features": {
    "comments": false,
    "replies": false,
    "reactions": false,
    "ratings": false,
    "reports": false,
    "profiles": false,
    "badges": false
  }
}
```

## Reserved endpoints

The following endpoint families are intentionally closed and currently return HTTP 503 with `COMMUNITY_PRELAUNCH`:

- `/api/community/comments`
- `/api/community/reactions`
- `/api/community/ratings`
- `/api/community/reports`
- `/api/community/profiles`
- `/api/community/moderation`

No request body is persisted or forwarded. The current server has no public identity adapter, database repository or moderation service.

## Future authenticated contract

Every write endpoint must require a validated server-side session, verified account state, CSRF protection for cookie-authenticated writes, role authorization and per-user/per-IP rate limits. A client-provided user id, role, account status or moderation decision must never be trusted.

Public reads must return only `published` comments and profiles allowed by their visibility settings. Moderation queues must require a moderator/admin role. Every moderation action must create an immutable audit entry.

# Security Policy

FelixisAPI holds real credentials: your provider API keys (encrypted at rest in
SQLite), a unified `/v1` bearer token, and a dashboard account. Bugs that expose
any of those are taken seriously. Thanks for reporting them responsibly.

## Supported versions

Fixes ship on the latest version maintained by **Farhaan**. Please pull or
rebuild the latest release to stay patched.

## Reporting a vulnerability

**Preferred:** GitHub private vulnerability reporting — go to
[http://github.com/thefarhaan/](http://github.com/thefarhaan/) and open a private
security report or contact **Farhaan** directly.

Please do not open a public issue or discussion for a security bug until a fix
is out.

A useful report includes:

- Affected version or commit, and how you run it (Docker, `npm run dev`, desktop app).
- The impact — what an attacker gets (read keys, bypass auth, RCE, etc.).
- Steps to reproduce: the exact request, config, or `.env` settings involved.
  Redact your real provider keys.
- Server logs around the failing request, where you can share them.

## What to expect

- **Acknowledgement:** within a few days. FelixisAPI is authored and maintained
  solely by **Farhaan**, so it is not a 24-hour SLA.
- **Fix:** best effort, prioritised by severity.
- **Disclosure:** once a fix is released.
- **No bug bounty.** Credit and a genuine thank-you are offered.

## Scope

In scope:

- The router server and its `/v1` proxy, `/api/*` admin routes, and `/mcp` endpoint.
- Dashboard authentication — the email + password account (scrypt, session tokens)
  and the unified API key.
- Key handling: AES-256-GCM encryption at rest, `ENCRYPTION_KEY` usage, encrypted
  DB backups, key import/export.
- The Electron desktop app and its local data directory.

# Scripts

Admin/maintenance scripts (user checks, admin password reset/update, bcrypt
tests, DB seeding) must **never** be committed to this public repository.

- Keep them in `scripts/local/` — that folder is git-ignored.
- Read credentials/connection strings from environment variables only;
  never hard-code passwords, hashes, or MongoDB URIs in a script.
- Removing a script from the repo does not erase git history. If a
  credential was ever committed, rotate it (admin password, DB password,
  JWT secret) — deletion alone is not enough.

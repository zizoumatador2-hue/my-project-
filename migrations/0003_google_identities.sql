-- Linked external sign-in identities ("Sign in with Google").
-- The worker also creates this table on first use (CREATE TABLE IF NOT EXISTS), so a deploy whose
-- token cannot run D1 migrations still works. Rollback: DROP TABLE user_identities; (users keep working).
CREATE TABLE IF NOT EXISTS user_identities (
  provider TEXT NOT NULL,
  subject TEXT NOT NULL,              -- Google "sub" (stable Google account ID)
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT,
  picture TEXT,                       -- Google profile image URL
  created_at INTEGER NOT NULL,
  last_login_at INTEGER,
  PRIMARY KEY (provider, subject)
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_identities_user_provider ON user_identities(user_id, provider);

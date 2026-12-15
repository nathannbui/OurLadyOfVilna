-- Our Lady of Vilna, Release 1 schema.
-- Standing decision (2026-12-13): no table or column holds information about children, students,
-- religious education registrations or classes. Times are UTC ISO-8601 strings (BR-04 converts at the edges).

CREATE TABLE staff (
  id          INTEGER PRIMARY KEY,
  email       TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL CHECK (role IN ('owner', 'editor')),
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  removed_at  TEXT                                  -- removed staff stay so audit entries keep an actor (FR-102)
);

CREATE TABLE announcements (
  id           INTEGER PRIMARY KEY,
  slug         TEXT NOT NULL UNIQUE,
  title_en     TEXT,
  title_vi     TEXT,
  body_en      TEXT,
  body_vi      TEXT,
  kind         TEXT NOT NULL DEFAULT 'general' CHECK (kind IN ('general', 'schedule_change')),
  cancels      TEXT NOT NULL DEFAULT '[]',          -- JSON list of "YYYY-MM-DD@HH:MM" Mass occurrences (BR-16)
  status       TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  publish_at   TEXT,
  expires_at   TEXT,
  pinned_at    TEXT,
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  CHECK (title_en IS NOT NULL OR title_vi IS NOT NULL)
);
CREATE INDEX announcements_public ON announcements (status, publish_at, expires_at);

CREATE TABLE events (
  id             INTEGER PRIMARY KEY,
  slug           TEXT NOT NULL UNIQUE,
  title_en       TEXT,
  title_vi       TEXT,
  description_en TEXT,
  description_vi TEXT,
  starts_at      TEXT NOT NULL,
  ends_at        TEXT,
  location       TEXT,
  image_key      TEXT,
  image_alt_en   TEXT,
  image_alt_vi   TEXT,
  status         TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  CHECK (title_en IS NOT NULL OR title_vi IS NOT NULL),
  CHECK (ends_at IS NULL OR ends_at >= starts_at)
);
CREATE INDEX events_public ON events (status, starts_at);

CREATE TABLE albums (
  id                 INTEGER PRIMARY KEY,
  slug               TEXT NOT NULL UNIQUE,
  title_en           TEXT,
  title_vi           TEXT,
  album_date         TEXT NOT NULL,                 -- parish date, YYYY-MM-DD
  shows_minors       INTEGER NOT NULL DEFAULT 0,
  consent_confirmed  INTEGER NOT NULL DEFAULT 0,    -- BR-30
  cover_photo_id     INTEGER,
  status             TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  CHECK (title_en IS NOT NULL OR title_vi IS NOT NULL)
);

CREATE TABLE photos (
  id         INTEGER PRIMARY KEY,
  album_id   INTEGER NOT NULL REFERENCES albums (id) ON DELETE CASCADE,
  full_key   TEXT NOT NULL,
  thumb_key  TEXT NOT NULL,
  width      INTEGER NOT NULL,
  height     INTEGER NOT NULL,
  alt_en     TEXT,                                  -- BR-30: never names children
  alt_vi     TEXT,
  sort       INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX photos_album ON photos (album_id, sort);

CREATE TABLE livestreams (
  id                INTEGER PRIMARY KEY,
  label_en          TEXT,
  label_vi          TEXT,
  url               TEXT NOT NULL,
  schedule_note_en  TEXT,
  schedule_note_vi  TEXT,
  sort              INTEGER NOT NULL DEFAULT 0,
  active            INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE bulletins (
  id             INTEGER PRIMARY KEY,
  bulletin_date  TEXT NOT NULL UNIQUE,              -- BR-33: one per date
  file_key       TEXT NOT NULL,
  size_bytes     INTEGER NOT NULL,
  uploaded_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- BR-42: who, what kind of thing, which ID, when. Never form contents or personal data.
CREATE TABLE audit_log (
  id         INTEGER PRIMARY KEY,
  at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  actor_id   INTEGER NOT NULL REFERENCES staff (id),
  action     TEXT NOT NULL,
  item_type  TEXT NOT NULL,
  item_id    INTEGER
);
CREATE INDEX audit_log_at ON audit_log (at DESC);

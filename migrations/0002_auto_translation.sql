-- D-24 / ADR-004: which fields were filled in by machine translation, per row: {"title":"vi","body":"vi"}.
ALTER TABLE announcements ADD COLUMN auto_lang TEXT NOT NULL DEFAULT '{}';
ALTER TABLE events        ADD COLUMN auto_lang TEXT NOT NULL DEFAULT '{}';
ALTER TABLE albums        ADD COLUMN auto_lang TEXT NOT NULL DEFAULT '{}';
ALTER TABLE photos        ADD COLUMN auto_lang TEXT NOT NULL DEFAULT '{}';
ALTER TABLE livestreams   ADD COLUMN auto_lang TEXT NOT NULL DEFAULT '{}';

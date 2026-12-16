-- Announcements can carry one picture, like events (key in R2 under announcements/, alt text in both languages).
ALTER TABLE announcements ADD COLUMN image_key TEXT;
ALTER TABLE announcements ADD COLUMN image_alt_en TEXT;
ALTER TABLE announcements ADD COLUMN image_alt_vi TEXT;

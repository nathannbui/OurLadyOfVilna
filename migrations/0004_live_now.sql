-- D-32: "We're live". At most one row: the live video staff are streaming now, shown on the homepage until ends_at.
CREATE TABLE live_now (
  id          INTEGER PRIMARY KEY CHECK (id = 1),
  video_url   TEXT NOT NULL,
  started_at  TEXT NOT NULL,
  ends_at     TEXT NOT NULL,
  started_by  INTEGER REFERENCES staff (id)
);

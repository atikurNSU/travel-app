-- Tables for Travel App. server.js runs this file when it starts.
CREATE TABLE IF NOT EXISTS trips (
  id          TEXT PRIMARY KEY,
  destination TEXT NOT NULL,
  start_day   TEXT NOT NULL,
  days        INTEGER NOT NULL CHECK (days BETWEEN 1 AND 7),
  people      INTEGER NOT NULL CHECK (people BETWEEN 1 AND 20),
  style       TEXT NOT NULL CHECK (style IN ('Budget', 'Standard', 'Comfort'))
);
CREATE TABLE IF NOT EXISTS activities (
  trip_id  TEXT NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  day      INTEGER NOT NULL,
  position INTEGER NOT NULL,
  activity TEXT NOT NULL,
  PRIMARY KEY (trip_id, day, position)
);
CREATE TABLE IF NOT EXISTS packed_items (
  trip_id TEXT NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  item    INTEGER NOT NULL,               -- position in the packing list in travel.js
  PRIMARY KEY (trip_id, item)
);

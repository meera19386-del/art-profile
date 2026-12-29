-- D1 schema for Yositha's Art Studio sketch metadata
CREATE TABLE IF NOT EXISTS sketches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'other',
  medium TEXT NOT NULL DEFAULT '',
  tags TEXT NOT NULL DEFAULT '',
  date TEXT NOT NULL DEFAULT '',
  image_key TEXT,
  drive_file_id TEXT,
  emoji TEXT NOT NULL DEFAULT '🎨',
  featured TEXT NOT NULL DEFAULT '',
  likes INTEGER NOT NULL DEFAULT 0,
  size_class TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_sketches_created_at ON sketches (created_at);

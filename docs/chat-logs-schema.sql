CREATE TABLE IF NOT EXISTS chat_turns (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS chat_turns_conversation_time ON chat_turns (conversation_id, created_at);
CREATE INDEX IF NOT EXISTS chat_turns_created_at ON chat_turns (created_at);

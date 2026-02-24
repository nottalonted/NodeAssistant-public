import { Role } from './../models/chat.dto';
// https://github.com/WiseLibs/better-sqlite3/blob/HEAD/docs/api.md
import Database from 'better-sqlite3';
import { LlamaMessageDto } from './../models/chat.dto';

// Add nativeBindings option if an error appear with tsc compilation.
// TODO : Add verbose function to get call.
export const db = new Database('assistant.db', {
  readonly: false,
  fileMustExist: false,
  timeout: 2000,
  verbose: null,
});
db.pragma('journal_mode = WAL');

// TODO: user_id is for now optional and null and need to be scale later with users table and multiple users handling via client.
export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      content TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role in ('system', 'user', 'assistant', 'tool')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log('Database ready.');
}

export function addMessage(
  role: Role,
  message: string,
  userId: number = 13373301,
) {
  const insert = db.prepare(
    'INSERT INTO messages (user_id, content, role) VALUES (?, ?, ?)',
  );
  insert.run(userId, message, role);
}

// TODO : for now there is only 20 messages taken, handle time limit or numbers with client and request body maybe ?
export function getMessages(): LlamaMessageDto[] {
  const rows = db
    .prepare(`SELECT role, content FROM messages ORDER BY id DESC LIMIT 20`)
    .all() as { role: Role; content: string }[];

  rows.reverse();

  const messages: LlamaMessageDto[] = [];

  // Pushing in first the system message which is the LLM context (.env)
  if (process.env.MODEL_CONTEXT) {
    messages.push({
      role: 'system',
      content: process.env.MODEL_CONTEXT,
    });
  }

  for (const row of rows) {
    messages.push({
      role: row.role,
      content: row.content,
    });
  }

  return messages;
}

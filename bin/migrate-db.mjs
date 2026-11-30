import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { neon } from '@neondatabase/serverless';
import { ensureSchema, isUsingPostgres } from '../server/db.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const sqlitePath = resolve(process.env.DSA_DB_PATH || join(root, 'data.sqlite'));

if (!isUsingPostgres()) {
  console.error('DATABASE_URL is not set (or DSA_DB_PATH / DSA_USE_SQLITE is forcing SQLite). Run with --env-file=.env.local.');
  process.exit(1);
}

await ensureSchema();
console.log('Neon Postgres schema verified.');

if (existsSync(sqlitePath)) {
  const localDb = new DatabaseSync(sqlitePath, { readOnly: true });
  const sql = neon(process.env.DATABASE_URL);
  const users = localDb.prepare('SELECT id, name, email, password_hash, progress_json, created_at FROM users').all();
  let migratedUsers = 0;
  for (const u of users) {
    const inserted = await sql`
      INSERT INTO users (id, name, email, password_hash, progress_json, created_at)
      VALUES (${u.id}, ${u.name}, ${u.email}, ${u.password_hash}, ${u.progress_json || '{}'}, ${u.created_at})
      ON CONFLICT (email) DO NOTHING
      RETURNING id
    `;
    if (inserted.length > 0) migratedUsers++;
  }

  let migratedTokens = 0;
  const hasPushTokens = localDb.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='push_tokens'").get();
  if (hasPushTokens) {
    const tokens = localDb.prepare('SELECT token_hash, user_id, created_at FROM push_tokens').all();
    for (const t of tokens) {
      const targetUser = await sql`SELECT id FROM users WHERE id = ${t.user_id} LIMIT 1`;
      if (targetUser.length === 0) continue;
      const inserted = await sql`
        INSERT INTO push_tokens (token_hash, user_id, created_at)
        VALUES (${t.token_hash}, ${t.user_id}, ${t.created_at})
        ON CONFLICT (user_id) DO NOTHING
        RETURNING token_hash
      `;
      if (inserted.length > 0) migratedTokens++;
    }
  }
  console.log(`Migrated ${migratedUsers}/${users.length} users and ${migratedTokens} push tokens from local data.sqlite.`);
} else {
  console.log('No local data.sqlite found; schema is ready.');
}

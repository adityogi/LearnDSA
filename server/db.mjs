import { neon } from '@neondatabase/serverless';
import { DatabaseSync } from 'node:sqlite';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));

let _sql = null;
let _sqlite = null;
let _schemaPromise = null;

export function isUsingPostgres() {
  return Boolean(process.env.DATABASE_URL && !process.env.DSA_DB_PATH && process.env.DSA_USE_SQLITE !== '1');
}

function getSql() {
  if (!_sql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL is not configured.');
    _sql = neon(url);
  }
  return _sql;
}

function getSqlite() {
  if (!_sqlite) {
    _sqlite = new DatabaseSync(process.env.DSA_DB_PATH || join(root, 'data.sqlite'));
    _sqlite.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;');
  }
  return _sqlite;
}

/**
 * Lazily ensure tables exist in whichever database backend is active.
 */
export async function ensureSchema() {
  if (!_schemaPromise) {
    _schemaPromise = (async () => {
      if (isUsingPostgres()) {
        const sql = getSql();
        await sql`
          CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            progress_json TEXT NOT NULL DEFAULT '{}',
            created_at TEXT NOT NULL
          )
        `;
        await sql`
          CREATE TABLE IF NOT EXISTS sessions (
            token_hash TEXT PRIMARY KEY,
            user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            expires_at BIGINT NOT NULL
          )
        `;
        await sql`CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions (expires_at)`;
        await sql`
          CREATE TABLE IF NOT EXISTS push_tokens (
            token_hash TEXT PRIMARY KEY,
            user_id TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
            created_at TEXT NOT NULL
          )
        `;
        await sql`
          CREATE TABLE IF NOT EXISTS rate_limits (
            bucket_key TEXT PRIMARY KEY,
            count INTEGER NOT NULL,
            reset_at BIGINT NOT NULL
          )
        `;
        await sql`
          CREATE TABLE IF NOT EXISTS push_events (
            user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            problem_id TEXT NOT NULL,
            payload_json TEXT NOT NULL,
            updated_at_ms BIGINT NOT NULL,
            PRIMARY KEY (user_id, problem_id)
          )
        `;
      } else {
        const db = getSqlite();
        db.exec(`
          CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            progress_json TEXT NOT NULL DEFAULT '{}',
            created_at TEXT NOT NULL
          );
          CREATE TABLE IF NOT EXISTS sessions (
            token_hash TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            expires_at INTEGER NOT NULL,
            FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
          );
          CREATE TABLE IF NOT EXISTS push_tokens (
            token_hash TEXT PRIMARY KEY,
            user_id TEXT NOT NULL UNIQUE,
            created_at TEXT NOT NULL,
            FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
          );
          CREATE TABLE IF NOT EXISTS rate_limits (
            bucket_key TEXT PRIMARY KEY,
            count INTEGER NOT NULL,
            reset_at INTEGER NOT NULL
          );
          CREATE TABLE IF NOT EXISTS push_events (
            user_id TEXT NOT NULL,
            problem_id TEXT NOT NULL,
            payload_json TEXT NOT NULL,
            updated_at_ms INTEGER NOT NULL,
            PRIMARY KEY (user_id, problem_id),
            FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
          );
        `);
      }
    })().catch(error => {
      _schemaPromise = null;
      throw error;
    });
  }
  return _schemaPromise;
}

export async function getUserBySessionHash(hash, nowMs = Date.now()) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    const rows = await sql`
      SELECT users.id, users.name, users.email, users.progress_json
      FROM sessions
      JOIN users ON users.id = sessions.user_id
      WHERE sessions.token_hash = ${hash} AND sessions.expires_at > ${nowMs}
      LIMIT 1
    `;
    return rows[0] || null;
  }
  const db = getSqlite();
  return db.prepare(`
    SELECT users.id, users.name, users.email, users.progress_json
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ?
  `).get(hash, nowMs) || null;
}

export async function getUserByPushTokenHash(hash) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    const rows = await sql`
      SELECT users.id, users.name, users.email, users.progress_json
      FROM push_tokens
      JOIN users ON users.id = push_tokens.user_id
      WHERE push_tokens.token_hash = ${hash}
      LIMIT 1
    `;
    return rows[0] || null;
  }
  const db = getSqlite();
  return db.prepare(`
    SELECT users.id, users.name, users.email, users.progress_json
    FROM push_tokens
    JOIN users ON users.id = push_tokens.user_id
    WHERE push_tokens.token_hash = ?
  `).get(hash) || null;
}

export async function getUserByEmail(email) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    const rows = await sql`SELECT id, name, email, password_hash, progress_json FROM users WHERE email = ${email} LIMIT 1`;
    return rows[0] || null;
  }
  const db = getSqlite();
  return db.prepare('SELECT id, name, email, password_hash, progress_json FROM users WHERE email = ?').get(email) || null;
}

export async function getUserProgressJson(userId) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    const rows = await sql`SELECT progress_json FROM users WHERE id = ${userId} LIMIT 1`;
    return rows[0]?.progress_json || '{}';
  }
  const db = getSqlite();
  const row = db.prepare('SELECT progress_json FROM users WHERE id = ?').get(userId);
  return row?.progress_json || '{}';
}

export async function createUser({ id, name, email, passwordHash, progressJson = '{}', createdAt }) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    const rows = await sql`
      INSERT INTO users (id, name, email, password_hash, progress_json, created_at)
      VALUES (${id}, ${name}, ${email}, ${passwordHash}, ${progressJson}, ${createdAt})
      ON CONFLICT (email) DO NOTHING
      RETURNING id
    `;
    return rows.length > 0;
  }
  const db = getSqlite();
  const info = db.prepare(`
    INSERT OR IGNORE INTO users (id, name, email, password_hash, progress_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, name, email, passwordHash, progressJson, createdAt);
  return info.changes > 0;
}

export async function insertSession({ tokenHash, userId, expiresAt }) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    await sql`INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (${tokenHash}, ${userId}, ${expiresAt})`;
    return;
  }
  const db = getSqlite();
  db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').run(tokenHash, userId, expiresAt);
}

export async function deleteSession(tokenHash) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    await sql`DELETE FROM sessions WHERE token_hash = ${tokenHash}`;
    return;
  }
  const db = getSqlite();
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
}

export async function updateUserProgressJson(userId, progressJson) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    await sql`UPDATE users SET progress_json = ${progressJson} WHERE id = ${userId}`;
    return;
  }
  const db = getSqlite();
  db.prepare('UPDATE users SET progress_json = ? WHERE id = ?').run(progressJson, userId);
}

export async function upsertPushToken({ tokenHash, userId, createdAt }) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    await sql`
      INSERT INTO push_tokens (token_hash, user_id, created_at)
      VALUES (${tokenHash}, ${userId}, ${createdAt})
      ON CONFLICT (user_id) DO UPDATE SET
        token_hash = EXCLUDED.token_hash,
        created_at = EXCLUDED.created_at
    `;
    return;
  }
  const db = getSqlite();
  db.prepare(`
    INSERT INTO push_tokens (token_hash, user_id, created_at) VALUES (?, ?, ?)
    ON CONFLICT (user_id) DO UPDATE SET token_hash = excluded.token_hash, created_at = excluded.created_at
  `).run(tokenHash, userId, createdAt);
}

export async function checkRateLimit(bucketKey, limit, windowMs, now = Date.now()) {
  await ensureSchema();
  const nextReset = now + windowMs;
  if (isUsingPostgres()) {
    const sql = getSql();
    const rows = await sql`
      INSERT INTO rate_limits (bucket_key, count, reset_at)
      VALUES (${bucketKey}, 1, ${nextReset})
      ON CONFLICT (bucket_key) DO UPDATE SET
        count = CASE WHEN rate_limits.reset_at <= ${now} THEN 1 ELSE rate_limits.count + 1 END,
        reset_at = CASE WHEN rate_limits.reset_at <= ${now} THEN ${nextReset} ELSE rate_limits.reset_at END
      RETURNING count
    `;
    return Number(rows[0]?.count || 0) <= limit;
  }
  const db = getSqlite();
  const row = db.prepare(`
    INSERT INTO rate_limits (bucket_key, count, reset_at)
    VALUES (?, 1, ?)
    ON CONFLICT (bucket_key) DO UPDATE SET
      count = CASE WHEN rate_limits.reset_at <= ? THEN 1 ELSE rate_limits.count + 1 END,
      reset_at = CASE WHEN rate_limits.reset_at <= ? THEN ? ELSE rate_limits.reset_at END
    RETURNING count
  `).get(bucketKey, nextReset, now, now, nextReset);
  return Number(row?.count || 0) <= limit;
}

export async function savePushEvent({ userId, problemId, payloadJson, updatedAtMs = Date.now() }) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    await sql`
      INSERT INTO push_events (user_id, problem_id, payload_json, updated_at_ms)
      VALUES (${userId}, ${problemId}, ${payloadJson}, ${updatedAtMs})
      ON CONFLICT (user_id, problem_id) DO UPDATE SET
        payload_json = EXCLUDED.payload_json,
        updated_at_ms = EXCLUDED.updated_at_ms
    `;
    return;
  }
  const db = getSqlite();
  db.prepare(`
    INSERT INTO push_events (user_id, problem_id, payload_json, updated_at_ms)
    VALUES (?, ?, ?, ?)
    ON CONFLICT (user_id, problem_id) DO UPDATE SET
      payload_json = excluded.payload_json,
      updated_at_ms = excluded.updated_at_ms
  `).run(userId, problemId, payloadJson, updatedAtMs);
}

export async function getLatestPushEvent({ userId, problemId, sinceMs = 0 }) {
  await ensureSchema();
  if (isUsingPostgres()) {
    const sql = getSql();
    const rows = await sql`
      SELECT payload_json, updated_at_ms
      FROM push_events
      WHERE user_id = ${userId} AND problem_id = ${problemId} AND updated_at_ms > ${sinceMs}
      LIMIT 1
    `;
    if (!rows[0]) return null;
    return { payload: JSON.parse(rows[0].payload_json), updatedAtMs: Number(rows[0].updated_at_ms) };
  }
  const db = getSqlite();
  const row = db.prepare(`
    SELECT payload_json, updated_at_ms
    FROM push_events
    WHERE user_id = ? AND problem_id = ? AND updated_at_ms > ?
  `).get(userId, problemId, sinceMs);
  if (!row) return null;
  return { payload: JSON.parse(row.payload_json), updatedAtMs: Number(row.updated_at_ms) };
}

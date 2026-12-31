import fs from 'fs';
import path from 'path';

export interface QueryResult<T = Record<string, unknown>> {
  rows: T[];
  rowCount: number;
}

export class DatabaseNotConfiguredError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DatabaseNotConfiguredError';
  }
}

type DatabaseBackend = 'neon-http' | 'local-dev-sqlite';

function getPostgresConnectionString(): string | null {
  const candidates = [
    process.env.DATABASE_URL,
    process.env.POSTGRES_URL,
    process.env.NEON_DATABASE_URL,
  ];
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      const val = candidate.trim();
      if (val.startsWith('postgres://') || val.startsWith('postgresql://')) {
        return val;
      }
    }
  }
  return null;
}

function getNeonHttpEndpoint(connectionString: string): string {
  const parsed = new URL(connectionString);
  return `https://${parsed.hostname}/sql`;
}

let neonSchemaInitialized = false;

async function executeNeonHttp<T = Record<string, unknown>>(
  connectionString: string,
  sql: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  const endpoint = getNeonHttpEndpoint(connectionString);
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Neon-Connection-String': connectionString,
    },
    body: JSON.stringify({
      query: sql,
      params,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    console.error('PostgreSQL HTTP query failed:', response.status, errText.slice(0, 300));
    throw new Error('Database query failed');
  }

  const data = (await response.json()) as {
    rows?: T[];
    rowCount?: number;
  };
  const rows = Array.isArray(data.rows) ? data.rows : [];
  return {
    rows,
    rowCount: typeof data.rowCount === 'number' ? data.rowCount : rows.length,
  };
}

async function ensureNeonSchema(connectionString: string): Promise<void> {
  if (neonSchemaInitialized) return;

  const statements = [
    `CREATE TABLE IF NOT EXISTS recipe_reviews (
      id TEXT PRIMARY KEY,
      recipe_id TEXT NOT NULL,
      reviewer_hash TEXT NOT NULL,
      display_name TEXT NOT NULL,
      rating SMALLINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
      review_text TEXT,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'hidden')),
      is_verified BOOLEAN NOT NULL DEFAULT FALSE,
      spam_score SMALLINT NOT NULL DEFAULT 0,
      spam_flags TEXT NOT NULL DEFAULT '[]',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      CONSTRAINT uq_recipe_reviews_one_per_reviewer UNIQUE (recipe_id, reviewer_hash)
    )`,
    `CREATE INDEX IF NOT EXISTS idx_recipe_reviews_public ON recipe_reviews (recipe_id, status, created_at DESC)`,
    `CREATE INDEX IF NOT EXISTS idx_recipe_reviews_moderation ON recipe_reviews (status, created_at DESC)`,
    `CREATE INDEX IF NOT EXISTS idx_recipe_reviews_suspicious ON recipe_reviews (spam_score DESC, created_at DESC)`,
    `CREATE TABLE IF NOT EXISTS review_rate_limits (
      bucket_key TEXT PRIMARY KEY,
      window_start TIMESTAMPTZ NOT NULL,
      hit_count INTEGER NOT NULL DEFAULT 1
    )`,
    `CREATE TABLE IF NOT EXISTS admin_credentials (
      id SMALLINT PRIMARY KEY CHECK (id = 1),
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
  ];

  for (const stmt of statements) {
    await executeNeonHttp(connectionString, stmt, []);
  }
  neonSchemaInitialized = true;
}

// Local development SQLite store (strictly disabled on Vercel / production)
type SqliteStatement = {
  all: (...args: unknown[]) => Record<string, unknown>[];
  run: (...args: unknown[]) => {changes: number | bigint};
};

type SqliteDb = {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
};

let devSqliteDb: SqliteDb | null = null;

async function getDevSqliteDb(): Promise<SqliteDb> {
  if (devSqliteDb) return devSqliteDb;

  const dataDir = path.resolve(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, {recursive: true});
  }
  const dbPath = path.join(dataDir, 'dev-reviews.sqlite');

  const sqliteMod = await import('node:sqlite');
  const db = new sqliteMod.DatabaseSync(dbPath) as unknown as SqliteDb;

  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS recipe_reviews (
      id TEXT PRIMARY KEY,
      recipe_id TEXT NOT NULL,
      reviewer_hash TEXT NOT NULL,
      display_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
      review_text TEXT,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'hidden')),
      is_verified INTEGER NOT NULL DEFAULT 0,
      spam_score INTEGER NOT NULL DEFAULT 0,
      spam_flags TEXT NOT NULL DEFAULT '[]',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE (recipe_id, reviewer_hash)
    );
    CREATE INDEX IF NOT EXISTS idx_recipe_reviews_public
      ON recipe_reviews (recipe_id, status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_recipe_reviews_moderation
      ON recipe_reviews (status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_recipe_reviews_suspicious
      ON recipe_reviews (spam_score DESC, created_at DESC);
    CREATE TABLE IF NOT EXISTS review_rate_limits (
      bucket_key TEXT PRIMARY KEY,
      window_start TEXT NOT NULL,
      hit_count INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS admin_credentials (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  devSqliteDb = db;
  return db;
}

function convertPgParamsToSqlite(sql: string, params: unknown[]): {sql: string; params: unknown[]} {
  const orderedParams: unknown[] = [];
  const convertedSql = sql.replace(/\$(\d+)/g, (_match, numStr: string) => {
    const idx = Number(numStr) - 1;
    const rawVal = params[idx];
    if (typeof rawVal === 'boolean') {
      orderedParams.push(rawVal ? 1 : 0);
    } else if (rawVal === undefined) {
      orderedParams.push(null);
    } else {
      orderedParams.push(rawVal);
    }
    return '?';
  });
  return {sql: convertedSql, params: orderedParams};
}

export function getActiveDatabaseBackend(): DatabaseBackend {
  const conn = getPostgresConnectionString();
  if (conn) return 'neon-http';
  if (process.env.VERCEL === '1' || process.env.NODE_ENV === 'production') {
    throw new DatabaseNotConfiguredError(
      'Persistent PostgreSQL database is not configured. Set DATABASE_URL (Neon / Vercel Postgres) in environment variables.',
    );
  }
  return 'local-dev-sqlite';
}

/**
 * Executes a parameterized SQL query using PostgreSQL (Neon/Vercel Postgres) in production
 * or local node:sqlite in non-production local development when DATABASE_URL is not set.
 */
export async function executeSql<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  const conn = getPostgresConnectionString();
  if (conn) {
    await ensureNeonSchema(conn);
    return executeNeonHttp<T>(conn, sql, params);
  }

  if (process.env.VERCEL === '1' || process.env.NODE_ENV === 'production') {
    throw new DatabaseNotConfiguredError(
      'Persistent PostgreSQL database is not configured. Set DATABASE_URL (Neon / Vercel Postgres) in environment variables.',
    );
  }

  const sqlite = await getDevSqliteDb();
  const {sql: sqliteSql, params: sqliteParams} = convertPgParamsToSqlite(sql, params);
  const trimmedUpper = sqliteSql.trim().toUpperCase();
  const returnsRows = trimmedUpper.startsWith('SELECT') || /\bRETURNING\b/i.test(sqliteSql);

  const stmt = sqlite.prepare(sqliteSql);
  if (returnsRows) {
    const rows = stmt.all(...sqliteParams) as T[];
    return {rows, rowCount: rows.length};
  }
  const info = stmt.run(...sqliteParams);
  return {rows: [], rowCount: Number(info.changes ?? 0)};
}

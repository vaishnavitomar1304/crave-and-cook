-- CRAVE & COOK — Recipe Rating & Review System PostgreSQL Schema
-- Compatible with Neon PostgreSQL and Vercel Postgres.

CREATE TABLE IF NOT EXISTS recipe_reviews (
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
);

CREATE INDEX IF NOT EXISTS idx_recipe_reviews_public
  ON recipe_reviews (recipe_id, status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_recipe_reviews_moderation
  ON recipe_reviews (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_recipe_reviews_suspicious
  ON recipe_reviews (spam_score DESC, created_at DESC);

CREATE TABLE IF NOT EXISTS review_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  window_start TIMESTAMPTZ NOT NULL,
  hit_count INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS admin_credentials (
  id SMALLINT PRIMARY KEY CHECK (id = 1),
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

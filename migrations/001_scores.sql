CREATE TABLE scores (
  id serial PRIMARY KEY,
  name text NOT NULL DEFAULT 'anon',
  score integer NOT NULL CHECK (score >= 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX scores_score_idx ON scores (score DESC);

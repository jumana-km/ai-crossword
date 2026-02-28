CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE,
  name text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE puzzles (
  id text PRIMARY KEY,
  size int,
  grid jsonb,
  entries jsonb,
  meta jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE solves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  puzzle_id text REFERENCES puzzles(id),
  user_id uuid REFERENCES users(id),
  time_taken int,
  score int,
  created_at timestamptz DEFAULT now()
);
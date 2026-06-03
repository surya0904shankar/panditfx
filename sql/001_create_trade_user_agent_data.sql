CREATE TABLE IF NOT EXISTS trade_user_agent_data (
  trade_id text PRIMARY KEY,
  user_agent text NOT NULL,
  parsed_data jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS trade_user_agent_data_updated_at_idx
  ON trade_user_agent_data (updated_at DESC);

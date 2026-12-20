CREATE TABLE IF NOT EXISTS players (
  wax_account TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_login_at TEXT
);

CREATE TABLE IF NOT EXISTS battles (
  battle_id TEXT PRIMARY KEY,
  player_account TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('pending','verified','rejected')),
  result_json TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(player_account) REFERENCES players(wax_account)
);

CREATE TABLE IF NOT EXISTS rewards (
  reward_id TEXT PRIMARY KEY,
  player_account TEXT NOT NULL,
  reward_type TEXT NOT NULL CHECK(reward_type IN ('wax','nft')),
  amount TEXT,
  asset_id TEXT,
  status TEXT NOT NULL CHECK(status IN ('locked','pending_review','paid','rejected')),
  tx_id TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(player_account) REFERENCES players(wax_account)
);

CREATE INDEX IF NOT EXISTS idx_battles_player ON battles(player_account);
CREATE INDEX IF NOT EXISTS idx_rewards_player ON rewards(player_account);

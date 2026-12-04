create table if not exists learner_progress (
  user_id text primary key,
  data text not null,
  updated_at timestamptz not null default now()
);

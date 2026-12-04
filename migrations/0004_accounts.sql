create table if not exists account_requests (
  email text primary key,
  created_at timestamptz not null default now(),
  approved_at timestamptz
);

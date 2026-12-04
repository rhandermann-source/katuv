create table if not exists card_flags (
  id text primary key,
  user_id text not null,
  email text not null default '',
  card_id text not null,
  label text not null,
  note text not null default '',
  created_at timestamptz not null default now(),
  resolved boolean not null default false
);

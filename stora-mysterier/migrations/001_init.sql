create table if not exists case_codes (
  code text primary key,
  case_id text not null,
  created_at timestamptz not null,
  activated_at timestamptz,
  expires_at timestamptz,
  status text not null,
  room_id text
);

create table if not exists rooms (
  id text primary key,
  code text not null unique,
  version integer not null,
  state jsonb not null,
  updated_at timestamptz not null
);

create table if not exists tv_sessions (
  pairing_code text primary key,
  token text not null unique,
  room_code text,
  created_at timestamptz not null,
  audio_unlocked boolean not null default false,
  last_seen_at timestamptz
);

create index if not exists tv_sessions_room_code_idx on tv_sessions (room_code);

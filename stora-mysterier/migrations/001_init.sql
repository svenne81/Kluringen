create table if not exists case_codes (
  code text primary key,
  case_id text not null,
  created_at text not null,
  activated_at text,
  expires_at text,
  status text not null,
  room_id text
);

create table if not exists tv_sessions (
  pairing_code text primary key,
  token text not null unique,
  room_code text,
  created_at text not null,
  audio_unlocked integer not null default 0,
  last_seen_at text
);

create index if not exists tv_sessions_room_code_idx on tv_sessions (room_code);

insert or ignore into case_codes (code, case_id, created_at, activated_at, expires_at, status, room_id)
values
  ('ROSLAGEN-TEST', 'grisslehamn-pilot', '2026-01-01T00:00:00.000Z', null, null, 'unused', null),
  ('GRISSLE-TEST', 'grisslehamn-pilot', '2026-01-01T00:00:00.000Z', null, null, 'unused', null),
  ('BRYGGA-TEST', 'grisslehamn-pilot', '2026-01-01T00:00:00.000Z', null, null, 'unused', null);

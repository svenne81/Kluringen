-- Backward-compatible checkout, gift card, and admin schema

alter table case_codes add column source text not null default 'test';
alter table case_codes add column max_players integer not null default 4;
alter table case_codes add column note text;
alter table case_codes add column order_id text;
alter table case_codes add column revoked_at text;

create index if not exists case_codes_order_id_idx on case_codes (order_id);
create index if not exists case_codes_source_idx on case_codes (source);

create table if not exists orders (
  id text primary key,
  stripe_session_id text unique,
  case_id text not null,
  email text not null,
  buyer_name text,
  amount_ore integer not null,
  currency text not null default 'sek',
  status text not null,
  code text,
  is_gift integer not null default 0,
  gift_recipient_email text,
  gift_message text,
  email_status text not null default 'pending',
  email_error text,
  email_sent_at text,
  created_at text not null,
  paid_at text
);

create index if not exists orders_status_idx on orders (status);
create index if not exists orders_created_at_idx on orders (created_at);

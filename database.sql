create table if not exists public.responses (
  id bigint generated always as identity primary key,
  answers jsonb not null,
  no_count integer not null default 0,
  elaine_count integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.responses enable row level security;
-- هیچ policy عمومی تعریف نکنید؛ فقط توابع سرور با service role به جدول دسترسی دارند.

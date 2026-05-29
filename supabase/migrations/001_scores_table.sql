-- Scores table for all 33 ToolsBracker tools
create table if not exists public.scores (
  id           uuid primary key default gen_random_uuid(),
  tool_id      text not null,
  player_name  text not null,
  country      text not null default 'US',
  score        numeric(12,4) not null,
  score_unit   text not null,
  direction    text not null check (direction in ('higher','lower')),
  duration_ms  integer,
  session_id   text not null,
  created_at   timestamptz not null default now()
);

-- Indexes for leaderboard queries
create index if not exists scores_tool_created on public.scores (tool_id, created_at desc);
create index if not exists scores_tool_score_desc on public.scores (tool_id, score desc);
create index if not exists scores_tool_score_asc on public.scores (tool_id, score asc);
create index if not exists scores_tool_country on public.scores (tool_id, country, score desc);
create index if not exists scores_session on public.scores (session_id);

-- Row level security
alter table public.scores enable row level security;

create policy "public_read" on public.scores
  for select using (true);

create policy "public_insert" on public.scores
  for insert with check (
    char_length(player_name) between 2 and 20
    and char_length(tool_id) > 0
    and char_length(session_id) > 0
  );

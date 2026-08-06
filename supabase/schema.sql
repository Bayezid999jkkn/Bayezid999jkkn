-- Supabase schema (simple)

create table apps (
  id serial primary key,
  title text not null,
  subtitle text,
  description text,
  price text,
  visibility boolean default true,
  created_at timestamptz default now()
);

create table app_media (
  id serial primary key,
  app_id int references apps(id) on delete cascade,
  url text,
  type text
);

create table purchases (
  id serial primary key,
  user_id uuid,
  app_id int references apps(id),
  price text,
  purchased_at timestamptz default now()
);

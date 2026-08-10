create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  content_type text not null check (content_type in ('tracks','courses','services','rnd','news')),
  parent_id uuid references public.content_items(id) on delete cascade,
  title text not null,
  slug text not null,
  position integer not null default 0,
  data jsonb not null default '{}'::jsonb,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(content_type, slug)
);

alter table public.content_items enable row level security;
create table if not exists public.admin_users (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admin_users enable row level security;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;
create policy "Public can read published content" on public.content_items for select using (published = true or public.is_admin());
create policy "Admins can insert content" on public.content_items for insert to authenticated with check (public.is_admin());
create policy "Admins can update content" on public.content_items for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins can delete content" on public.content_items for delete to authenticated using (public.is_admin());

insert into storage.buckets (id, name, public) values ('content-images', 'content-images', true) on conflict (id) do nothing;
create policy "Public can view content images" on storage.objects for select using (bucket_id = 'content-images');
create policy "Admins can upload content images" on storage.objects for insert to authenticated with check (bucket_id = 'content-images' and public.is_admin());
create policy "Admins can update content images" on storage.objects for update to authenticated using (bucket_id = 'content-images' and public.is_admin());
create policy "Admins can delete content images" on storage.objects for delete to authenticated using (bucket_id = 'content-images' and public.is_admin());

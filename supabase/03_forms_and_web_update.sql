-- Forms, Web Update and the single call that gives the website its content.
-- Run once, after 01_schema.sql and 02_content.sql.

begin;

-- --------------------------------------------------------------------- forms

-- Recent form entries per visitor, to slow down spam. Addresses are stored only as a salted hash, for one day.
create table private.form_salt (salt text not null);
insert into private.form_salt values (gen_random_uuid()::text || gen_random_uuid()::text);
create table private.form_hits (visitor text not null, created_at timestamptz not null default now());
create index form_hits_created_at_idx on private.form_hits (created_at);

-- The only way the website can add a form entry. The table checks reject anything too long or incomplete.
create function public.submit_form(kind text, entry jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  headers json := nullif(current_setting('request.headers', true), '')::json;
  address text := coalesce(headers ->> 'cf-connecting-ip', split_part(headers ->> 'x-forwarded-for', ',', 1), '');
  this_visitor text := encode(sha256(convert_to((select salt from private.form_salt) || address, 'UTF8')), 'hex');
begin
  -- People never see this field, only bots fill it in
  if coalesce(entry ->> 'website', '') <> '' then
    return;
  end if;

  -- The limit per visitor is generous because a whole campus can share one address
  delete from private.form_hits where created_at < now() - interval '1 day';
  if (select count(*) from private.form_hits where visitor = this_visitor and created_at > now() - interval '10 minutes') >= 20
    or (select count(*) from private.form_hits where created_at > now() - interval '1 hour') >= 500 then
    raise sqlstate 'PT429' using message = 'Too many entries';
  end if;
  insert into private.form_hits (visitor) values (this_visitor);

  if kind = 'subscriber' then
    insert into public.subscribers (email) values (lower(trim(entry ->> 'email'))) on conflict (email) do nothing;
  elsif kind = 'message' then
    insert into public.contact_messages (name, email, topic, message)
    values (trim(entry ->> 'name'), trim(entry ->> 'email'), trim(coalesce(entry ->> 'topic', '')), trim(entry ->> 'message'));
  else
    insert into public.applications (kind, name, email, phone, affiliation, interest, notes)
    values (submit_form.kind, trim(entry ->> 'name'), trim(entry ->> 'email'), trim(coalesce(entry ->> 'phone', '')),
      trim(coalesce(entry ->> 'affiliation', '')), trim(coalesce(entry ->> 'interest', '')), trim(coalesce(entry ->> 'notes', '')));
  end if;
end;
$$;
revoke all on function public.submit_form(text, jsonb) from public;
grant execute on function public.submit_form(text, jsonb) to anon, authenticated;

-- ------------------------------------------------------------- event photos

-- An event keeps its own list of photos, so both are always saved together
alter table public.events add column images text[] not null default '{}';
update public.events e
  set images = (select coalesce(array_agg(i.image order by i.sort_order), '{}') from public.event_images i where i.event_id = e.id);
drop table public.event_images;

-- --------------------------------------------------------------------- trash

do $$
declare
  t text;
begin
  foreach t in array array['hero_slides', 'events', 'publications', 'awards', 'team_members', 'testimonials', 'partners', 'impact_stats'] loop
    execute format('alter table public.%I add column deleted_at timestamptz', t);
    execute format('alter policy "read published" on public.%I using ((published and deleted_at is null) or (select private.is_staff()))', t);
  end loop;
end;
$$;

-- ------------------------------------------------------- one item per place

-- When an event takes a home page place, the event that was there gets the place it came from
create function private.swap_featured_event() returns trigger
language plpgsql set search_path = '' as $$
begin
  update public.events set featured_order = case when tg_op = 'UPDATE' then old.featured_order end
    where featured_order = new.featured_order and id <> new.id;
  return new;
end;
$$;
create trigger swap_featured_event before insert or update of featured_order on public.events
  for each row when (pg_trigger_depth() = 0 and new.featured_order is not null)
  execute function private.swap_featured_event();

create function private.keep_one_lead_award() returns trigger
language plpgsql set search_path = '' as $$
begin
  update public.awards set is_lead = false where is_lead and id <> new.id;
  return new;
end;
$$;
create trigger keep_one_lead_award before insert or update of is_lead on public.awards
  for each row when (pg_trigger_depth() = 0 and new.is_lead)
  execute function private.keep_one_lead_award();

-- ------------------------------------------------------- fixed page sections

create table public.page_content (
  key text primary key,
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  updated_at timestamptz not null default now()
);
alter table public.page_content enable row level security;
revoke all on public.page_content from anon, authenticated;
grant select on public.page_content to anon, authenticated;
grant update (content) on public.page_content to authenticated;
grant all on public.page_content to service_role;
create policy "read" on public.page_content for select to anon, authenticated using (true);
create policy "staff update" on public.page_content for update to authenticated
  using ((select private.is_staff())) with check ((select private.is_staff()));
create trigger touch_updated_at before update on public.page_content for each row execute function private.touch_updated_at();

insert into public.page_content (key, content) values
('home', $json${
  "award_line": "Winner, Green Apple Environment Award 2025, London",
  "intro": "A youth-led movement from Bangladesh, advancing climate action through education, research and innovation.",
  "about_lead": "Earth's Ants is an international award winning, registered non-governmental youth organization committed to environmental research, climate action, youth empowerment and sustainable innovation.",
  "about_note": "Registered with the Department of Youth Development under the Ministry of Youth and Sports, Government of the People's Republic of Bangladesh, pursuant to the Youth Organizations (Registration and Operation) Act, 2015 (Act No. 8 of 2015)."
}$json$),
('work', $json${
  "text": "Small, coordinated effort adds up. Our work runs along four lines.",
  "items": [
    {"title": "Climate education", "text": "Building climate literacy and green skills among young people.", "image": "/event_img_70.jpg", "object_position": "50% 50%"},
    {"title": "Research and innovation", "text": "Turning environmental challenges into evidence-based solutions.", "image": "/event_img_17.jpg", "object_position": "50% 50%"},
    {"title": "Community action", "text": "Taking sustainability from awareness to action at the local level.", "image": "/event_img_7.jpg", "object_position": "70% 50%"},
    {"title": "Global youth network", "text": "Connecting young changemakers across 16 countries for collective action.", "image": "/event_img_26.jpg", "object_position": "50% 50%"}
  ]
}$json$),
('greenfluence', $json${
  "visible": true,
  "title": "GreenFluence 2026",
  "text": "A national platform where students tackle real-world UN SDG challenges through 90-second video reels, connecting creative pitches with brand partnerships.",
  "image": "/Greenfluence.png",
  "button": "Go to GreenFluence"
}$json$),
('about', $json${
  "title": "A youth-led movement for a sustainable planet",
  "text": "Building a generation of youth leaders through education, research, innovation and action; from Bangladesh to the world.",
  "image": "/event_img_61.jpg",
  "who": "Founded in 2021, **Earth's Ants** is a Bangladesh-born, youth-led environmental organization advancing climate education, environmental awareness, research, innovation, and community-based sustainability action.\n\nGuided by our motto, “Think, Live & Work Like Ants,” we empower young people to learn, lead, and act collectively for a more sustainable future through institutional programmes, clean campus initiatives, research-based discussions, digital campaigns, policy engagement, and grassroots outreach.\n\nWith a growing network across **100+ institutions in 16 countries**, we work with students, educators, experts, youth leaders, and communities to promote climate literacy, green skills, responsible behavior, and local resilience, moving beyond awareness toward measurable, scalable, partnership-driven impact.",
  "mission": "Earth’s Ants exists to empower youth as leaders, innovators, and changemakers for a sustainable future. Through climate education, research, community engagement, and innovation-driven initiatives, we equip young people with the knowledge, skills, and opportunities to address environmental challenges. Guided by our philosophy “Think, Live & Work Like Ants,” we believe collective action creates lasting impact. By connecting youth, institutions, experts, and communities, we transform environmental awareness into practical solutions that strengthen climate resilience, protect biodiversity, and promote responsible living.",
  "vision": "We envision a future where sustainability becomes a shared responsibility, where communities, guided by science, education, and innovation, work together to protect nature and build a resilient planet. Our vision is to inspire a generation of environmentally responsible leaders who develop climate-smart solutions, advance green innovation, and create sustainable communities. By nurturing youth-driven action and collaboration, we aspire to contribute toward making Bangladesh a global model for sustainability by 2040.",
  "initiatives": [
    {"title": "Shonar Tori", "image": "/event_img_14.jpg", "url": "https://www.shonartori.store", "button": "Visit the shop", "text": "Shonar Tori is Earth’s Ants’ sustainable lifestyle initiative as well as a social enterprise dedicated to preserving Bengal’s rich cultural heritage while creating opportunities for rural artisans and traditional craftsmen. By connecting authentic craftsmanship with conscious consumers, Shonar Tori promotes ethical fashion, responsible consumption, and the preservation of indigenous artistic traditions. The initiative represents our belief that sustainability is not only about protecting nature, it is also about protecting communities, culture and livelihoods."},
    {"title": "ANTHROGEN Lab", "image": "/event_img_18.jpg", "url": "", "button": "", "text": "ANTHROGEN Lab is Earth’s Ants’ research and innovation platform dedicated to exploring environmental challenges through scientific thinking, interdisciplinary research and solution-oriented approaches. The lab aims to bridge the gap between knowledge and action by encouraging young researchers, innovators, and environmental thinkers to develop practical solutions for climate resilience, sustainability, and future challenges. Through research, experimentation, collaboration and knowledge sharing, ANTHROGEN Lab nurtures the next generation of environmental scientists and innovators."}
  ]
}$json$),
('logos', $json${"light": "/img/logo-light.webp", "dark": "/img/logo-dark.webp"}$json$);

-- ---------------------------------------------- everything the website shows

create function public.site_content() returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'settings', (select to_jsonb(s) - '{id,updated_at}'::text[] from public.site_settings s),
    'pages', (select jsonb_object_agg(p.key, p.content) from public.page_content p),
    'slides', (select coalesce(jsonb_agg(to_jsonb(x) - '{published,sort_order,created_at,updated_at,deleted_at}'::text[] order by x.sort_order, x.id), '[]') from public.hero_slides x where x.published and x.deleted_at is null),
    'stats', (select coalesce(jsonb_agg(to_jsonb(x) - '{published,sort_order,created_at,updated_at,deleted_at}'::text[] order by x.sort_order, x.id), '[]') from public.impact_stats x where x.published and x.deleted_at is null),
    'events', (select coalesce(jsonb_agg(to_jsonb(x) - '{published,sort_order,created_at,updated_at,deleted_at}'::text[] order by x.sort_order, x.id), '[]') from public.events x where x.published and x.deleted_at is null),
    'awards', (select coalesce(jsonb_agg(to_jsonb(x) - '{published,sort_order,created_at,updated_at,deleted_at}'::text[] order by x.sort_order, x.id), '[]') from public.awards x where x.published and x.deleted_at is null),
    'publications', (select coalesce(jsonb_agg(to_jsonb(x) - '{published,sort_order,created_at,updated_at,deleted_at}'::text[] order by x.sort_order, x.id), '[]') from public.publications x where x.published and x.deleted_at is null),
    'team', (select coalesce(jsonb_agg(to_jsonb(x) - '{published,sort_order,created_at,updated_at,deleted_at}'::text[] order by x.sort_order, x.id), '[]') from public.team_members x where x.published and x.deleted_at is null),
    'testimonials', (select coalesce(jsonb_agg(to_jsonb(x) - '{published,sort_order,created_at,updated_at,deleted_at}'::text[] order by x.sort_order, x.id), '[]') from public.testimonials x where x.published and x.deleted_at is null),
    'partners', (select coalesce(jsonb_agg(to_jsonb(x) - '{published,sort_order,created_at,updated_at,deleted_at}'::text[] order by x.sort_order, x.id), '[]') from public.partners x where x.published and x.deleted_at is null)
  );
$$;
revoke all on function public.site_content() from public;
grant execute on function public.site_content() to anon, authenticated;

commit;

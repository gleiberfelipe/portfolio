-- Agenda do Barber Shop.
-- O site é público e não tem login. Cada navegador guarda um código secreto
-- (visitante), e só quem tem o código vê ou altera as próprias reservas.
-- Nenhum nome, e-mail ou telefone é guardado aqui.

create table public.barbershops (
  id text primary key,
  name text not null
);

create table public.services (
  id text primary key,
  name text not null,
  price numeric(10, 2) not null check (price >= 0)
);

create table public.barbershop_services (
  barbershop_id text not null references public.barbershops on delete cascade,
  service_id text not null references public.services on delete cascade,
  primary key (barbershop_id, service_id)
);
create index on public.barbershop_services (service_id);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  visitor_id uuid not null,
  barbershop_id text not null,
  service_id text not null,
  day date not null,
  hour text not null check (hour ~ '^[0-2][0-9]:[0-5][0-9]$'),
  price numeric(10, 2) not null,
  paid boolean not null default false,
  rating smallint check (rating between 1 and 5),
  created_at timestamptz not null default now(),
  foreign key (barbershop_id, service_id) references public.barbershop_services,
  -- É o banco que garante que duas pessoas não fiquem com o mesmo horário.
  unique (barbershop_id, day, hour)
);
create index on public.bookings (visitor_id, day);
create index on public.bookings (barbershop_id, service_id);
create index on public.bookings (day);

-- As tabelas ficam fechadas. O site só fala com as funções abaixo.
alter table public.barbershops enable row level security;
alter table public.services enable row level security;
alter table public.barbershop_services enable row level security;
alter table public.bookings enable row level security;
revoke all on public.barbershops, public.services, public.barbershop_services, public.bookings from anon, authenticated;

-- Só os horários ocupados, sem dizer de quem são.
create function public.busy_hours(p_barbershop text, p_day date)
returns setof text
language sql stable security definer set search_path = ''
as $$
  select hour from public.bookings where barbershop_id = p_barbershop and day = p_day;
$$;

create function public.my_bookings(p_visitor uuid)
returns table (id uuid, barbershop_id text, service_id text, day date, hour text, paid boolean, rating smallint)
language sql stable security definer set search_path = ''
as $$
  select b.id, b.barbershop_id, b.service_id, b.day, b.hour, b.paid, b.rating
  from public.bookings b where b.visitor_id = p_visitor
  order by b.day, b.hour limit 100;
$$;

create function public.create_booking(
  p_visitor uuid, p_barbershop text, p_service text, p_day date, p_hour text, p_paid boolean
)
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v_now timestamp := now() at time zone 'America/Sao_Paulo';
  v_minutes int;
  v_price numeric;
  v_id uuid;
begin
  if p_visitor is null or p_hour is null or p_hour !~ '^[0-2][0-9]:[0-5][0-9]$' then
    raise exception 'invalid' using errcode = 'P0001';
  end if;

  -- Mesma agenda do site: segunda a sábado, das 9h às 20h15, de 45 em 45 minutos.
  v_minutes := split_part(p_hour, ':', 1)::int * 60 + split_part(p_hour, ':', 2)::int - 540;
  if v_minutes not between 0 and 675 or v_minutes % 45 <> 0
     or p_day is null or extract(dow from p_day) = 0
     or p_day > v_now::date + 61
     or p_day + p_hour::time <= v_now then
    raise exception 'invalid' using errcode = 'P0001';
  end if;

  select s.price into v_price
  from public.barbershop_services bs join public.services s on s.id = bs.service_id
  where bs.barbershop_id = p_barbershop and bs.service_id = p_service;
  if v_price is null then
    raise exception 'invalid' using errcode = 'P0001';
  end if;

  -- Limites para a demonstração não ser lotada por uma pessoa ou por um robô.
  perform pg_advisory_xact_lock(4950241);
  if (select count(*) from public.bookings where visitor_id = p_visitor and day >= v_now::date) >= 8
     or (select count(*) from public.bookings where created_at > now() - interval '1 hour') >= 60 then
    raise exception 'limit' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.bookings where visitor_id = p_visitor and day = p_day and hour = p_hour) then
    raise exception 'taken' using errcode = 'P0001';
  end if;
  delete from public.bookings where day < v_now::date - 90;

  insert into public.bookings (visitor_id, barbershop_id, service_id, day, hour, price, paid)
  values (p_visitor, p_barbershop, p_service, p_day, p_hour, v_price, coalesce(p_paid, false))
  returning id into v_id;
  return v_id;
exception when unique_violation then
  raise exception 'taken' using errcode = 'P0001';
end;
$$;

-- Só cancela o que ainda não aconteceu.
create function public.cancel_booking(p_visitor uuid, p_id uuid)
returns boolean
language sql security definer set search_path = ''
as $$
  with gone as (
    delete from public.bookings
    where id = p_id and visitor_id = p_visitor
      and day + hour::time > now() at time zone 'America/Sao_Paulo'
    returning 1
  )
  select exists (select 1 from gone);
$$;

-- Só avalia depois do atendimento.
create function public.rate_booking(p_visitor uuid, p_id uuid, p_rating int)
returns boolean
language sql security definer set search_path = ''
as $$
  with done as (
    update public.bookings set rating = p_rating
    where id = p_id and visitor_id = p_visitor and p_rating between 1 and 5
      and day + hour::time <= now() at time zone 'America/Sao_Paulo'
    returning 1
  )
  select exists (select 1 from done);
$$;

revoke execute on function
  public.busy_hours(text, date), public.my_bookings(uuid),
  public.create_booking(uuid, text, text, date, text, boolean),
  public.cancel_booking(uuid, uuid), public.rate_booking(uuid, uuid, int)
from public, authenticated;
grant execute on function
  public.busy_hours(text, date), public.my_bookings(uuid),
  public.create_booking(uuid, text, text, date, text, boolean),
  public.cancel_booking(uuid, uuid), public.rate_booking(uuid, uuid, int)
to anon;

-- Mesmas barbearias e serviços de src/dados.ts.
insert into public.barbershops (id, name) values
  ('vintage', 'Barbearia Vintage'),
  ('corte-estilo', 'Corte & Estilo'),
  ('barba-navalha', 'Barba & Navalha'),
  ('machado-tesoura', 'Machado & Tesoura'),
  ('estilo-classico', 'Estilo Clássico'),
  ('estilo-urbano', 'Estilo Urbano'),
  ('cavalheiros', 'Clube dos Cavalheiros'),
  ('navalha-de-ouro', 'Navalha de Ouro'),
  ('central', 'Barbearia Central'),
  ('salao-do-bairro', 'Salão do Bairro');

insert into public.services (id, name, price) values
  ('corte', 'Corte de cabelo', 60),
  ('barba', 'Barba', 40),
  ('pezinho', 'Pezinho', 35),
  ('sobrancelha', 'Sobrancelha', 20),
  ('massagem', 'Massagem', 50),
  ('hidratacao', 'Hidratação', 25);

insert into public.barbershop_services (barbershop_id, service_id) values
  ('vintage', 'corte'), ('vintage', 'barba'), ('vintage', 'pezinho'), ('vintage', 'sobrancelha'), ('vintage', 'massagem'), ('vintage', 'hidratacao'),
  ('corte-estilo', 'corte'), ('corte-estilo', 'pezinho'), ('corte-estilo', 'sobrancelha'), ('corte-estilo', 'hidratacao'),
  ('barba-navalha', 'barba'), ('barba-navalha', 'pezinho'), ('barba-navalha', 'massagem'), ('barba-navalha', 'hidratacao'),
  ('machado-tesoura', 'corte'), ('machado-tesoura', 'barba'), ('machado-tesoura', 'massagem'), ('machado-tesoura', 'hidratacao'),
  ('estilo-classico', 'corte'), ('estilo-classico', 'barba'), ('estilo-classico', 'pezinho'), ('estilo-classico', 'sobrancelha'),
  ('estilo-urbano', 'corte'), ('estilo-urbano', 'barba'), ('estilo-urbano', 'pezinho'), ('estilo-urbano', 'sobrancelha'),
  ('cavalheiros', 'corte'), ('cavalheiros', 'barba'), ('cavalheiros', 'pezinho'), ('cavalheiros', 'massagem'),
  ('navalha-de-ouro', 'corte'), ('navalha-de-ouro', 'pezinho'), ('navalha-de-ouro', 'sobrancelha'), ('navalha-de-ouro', 'hidratacao'),
  ('central', 'corte'), ('central', 'barba'), ('central', 'pezinho'), ('central', 'hidratacao'),
  ('salao-do-bairro', 'corte'), ('salao-do-bairro', 'sobrancelha'), ('salao-do-bairro', 'massagem'), ('salao-do-bairro', 'hidratacao');

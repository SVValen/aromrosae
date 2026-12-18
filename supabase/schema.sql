-- Aroma Rosae: esquema completo. Se corre una sola vez en un proyecto Supabase vacío.
-- Todo el acceso pasa por el servidor de Next.js con la service role key,
-- así que RLS queda activado sin políticas (nadie entra con la anon key).

create extension if not exists pgcrypto;

create table public.negocio (
  id int primary key default 1 check (id = 1),
  nombre text not null default 'Aroma Rosae',
  descripcion text default 'Velas artesanales hechas a mano',
  whatsapp text,
  instagram text,
  logo_url text,
  actualizado_en timestamptz not null default now()
);
insert into public.negocio (id) values (1);

create table public.productos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  descripcion text,
  precio numeric(12,2) check (precio is null or precio >= 0),
  stock int not null default 0 check (stock >= 0),
  categoria text,
  aromas text[] not null default '{}',
  fotos_urls text[] not null default '{}',
  activo boolean not null default true,
  destacado boolean not null default false,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index productos_activo_idx on public.productos (activo, destacado desc, creado_en desc);

create table public.usuarios (
  id uuid primary key default gen_random_uuid(),
  usuario text not null unique,
  nombre text not null,
  password_hash text not null,
  creado_en timestamptz not null default now()
);

alter table public.negocio enable row level security;
alter table public.productos enable row level security;
alter table public.usuarios enable row level security;

-- Bucket público para fotos (lectura pública, escritura solo desde el servidor).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']);

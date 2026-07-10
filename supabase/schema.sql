-- ============================================================
-- Passerelle — script de setup Supabase
-- A coller dans Supabase > SQL Editor > New query > Run
-- ============================================================

-- Extension necessaire pour gen_random_uuid() (activee par defaut sur Supabase)
create extension if not exists pgcrypto;

-- ============================================================
-- 1. Enums
-- ============================================================
create type "EducationLevel" as enum ('BAC_2', 'BAC_3_LICENCE', 'BAC_5_MASTER', 'DOCTORAT', 'AUTRE');
create type "MentorStatus" as enum ('PENDING', 'VALIDATED', 'REJECTED');

-- ============================================================
-- 2. Tables
-- ============================================================
create table "domains" (
    "id"   text not null default gen_random_uuid()::text,
    "name" text not null,
    "slug" text not null,
    constraint "domains_pkey" primary key ("id")
);
create unique index "domains_name_key" on "domains"("name");
create unique index "domains_slug_key" on "domains"("slug");

create table "mentors" (
    "id"                text not null default gen_random_uuid()::text,
    "first_name"        text not null,
    "last_name"         text not null,
    "whatsapp_number"   text not null,
    "university"        text not null,
    "education_level"   "EducationLevel" not null,
    "current_workplace" text not null,
    "current_position"  text,
    "linkedin_url"      text,
    "status"            "MentorStatus" not null default 'PENDING',
    "created_at"        timestamp(3) not null default current_timestamp,
    "updated_at"        timestamp(3) not null default current_timestamp,
    "validated_at"      timestamp(3),
    constraint "mentors_pkey" primary key ("id")
);

create table "mentor_domains" (
    "mentor_id" text not null,
    "domain_id" text not null,
    constraint "mentor_domains_pkey" primary key ("mentor_id", "domain_id"),
    constraint "mentor_domains_mentor_id_fkey" foreign key ("mentor_id") references "mentors"("id") on delete cascade on update cascade,
    constraint "mentor_domains_domain_id_fkey" foreign key ("domain_id") references "domains"("id") on delete cascade on update cascade
);

create table "admins" (
    "id"            text not null default gen_random_uuid()::text,
    "email"         text not null,
    "password_hash" text not null,
    "created_at"    timestamp(3) not null default current_timestamp,
    constraint "admins_pkey" primary key ("id")
);
create unique index "admins_email_key" on "admins"("email");

-- ============================================================
-- 3. Seed : les 20 domaines
-- ============================================================
insert into "domains" ("name", "slug") values
  ('Médecine et Santé', 'medecine-sante'),
  ('Ingénierie et Technologies', 'ingenierie-technologies'),
  ('Informatique et Développement Logiciel', 'informatique-developpement'),
  ('Droit et Justice', 'droit-justice'),
  ('Finance et Banque', 'finance-banque'),
  ('Comptabilité et Audit', 'comptabilite-audit'),
  ('Marketing et Communication', 'marketing-communication'),
  ('Entrepreneuriat et Business', 'entrepreneuriat-business'),
  ('Enseignement et Éducation', 'enseignement-education'),
  ('Architecture et Urbanisme', 'architecture-urbanisme'),
  ('Génie Civil et BTP', 'genie-civil-btp'),
  ('Agriculture et Agroalimentaire', 'agriculture-agroalimentaire'),
  ('Sciences et Recherche', 'sciences-recherche'),
  ('Arts et Design', 'arts-design'),
  ('Journalisme et Médias', 'journalisme-medias'),
  ('Ressources Humaines', 'ressources-humaines'),
  ('Diplomatie et Relations Internationales', 'diplomatie-relations-internationales'),
  ('Tourisme et Hôtellerie', 'tourisme-hotellerie'),
  ('Transport et Logistique', 'transport-logistique'),
  ('Environnement et Développement Durable', 'environnement-developpement-durable');

-- ============================================================
-- 4. Seed : compte admin par defaut
--    email    : admin@passerelle.dev
--    password : Passerelle2026!
--    ⚠️ Changez ce mot de passe apres le premier test (via un UPDATE SQL,
--    il n'y a pas encore d'ecran "changer mon mot de passe" dans le dashboard).
-- ============================================================
insert into "admins" ("email", "password_hash") values
  ('admin@passerelle.dev', '$2b$10$K1S.CXtxUCLg8kLmjr1KPepk.m0R.o0XyHrBz6UWNtBhsJTgGedBK');

-- ============================================================
-- 5. Row Level Security
--    Le backend NestJS utilise la cle service_role (qui bypass RLS).
--    On active RLS sans policy sur les tables sensibles pour bloquer
--    tout acces direct via la cle anon/publique depuis le frontend.
-- ============================================================
alter table "mentors" enable row level security;
alter table "mentor_domains" enable row level security;
alter table "admins" enable row level security;
-- "domains" reste lisible publiquement (liste des domaines pour le formulaire/filtre)
alter table "domains" enable row level security;
create policy "domains_public_read" on "domains" for select using (true);

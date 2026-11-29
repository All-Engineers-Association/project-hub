# Supabase Database Migrations

This directory contains plain SQL migrations and seed data for **AEA Project Hub**.

## Important: Run via Supabase CLI Only

These migrations are designed to be applied using the **Supabase CLI** against a Supabase project (local Supabase stack or remote linked project):

```bash
supabase db push
# or
supabase migration up
```

**Do not** run these SQL files directly against a standalone local PostgreSQL instance without the Supabase CLI context. The Row-Level Security (RLS) policies, `is_admin(uid uuid)` helper function, and `members.user_id` foreign key depend on Supabase's `auth` schema (`auth.users`, `auth.uid()`) and built-in `anon` / `authenticated` / `service_role` database roles.

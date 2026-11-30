# D V Consultancy — Deployment & Handover Guide

## 1. Environment Variables
Copy `.env.example` to `.env.local` (or configure in Vercel Project Settings):
- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Public Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Server-side only; **never** expose to client
- `OPENAI_API_KEY` — Server-side only for `/api/ai/career-analyze`
- `NEXT_PUBLIC_APP_URL` — Production URL (e.g. `https://dvconsultancy.in`)
- `NEXT_PUBLIC_ENABLE_DEMO_DATA` — Set to `false` in production once live jobs are seeded

## 2. Database Setup (Supabase / PostgreSQL)
1. Run `supabase/migrations/0001_initial_schema.sql` in the Supabase SQL Editor or via `supabase db push`.
2. Create private Storage buckets:
   - `resumes` (Private, RLS restricted to owner + authorized recruiters/employers with active application)
   - `employer-verifications` (Private, RLS restricted to employer owner + admin)
3. Enable Email Confirmation in Supabase Auth settings.

## 3. Pre-Launch Owner Verification Checklist
- [ ] Confirm official Nagpur PIN code (public listings vary; e.g., 440017).
- [ ] Confirm official business phone number, WhatsApp Business number, and email address.
- [ ] Confirm office operating hours at 618, Pushpa Apartment, Indora Square, Kamptee Road, Nagpur.
- [ ] Set `NEXT_PUBLIC_ENABLE_DEMO_DATA=false` before public launch.

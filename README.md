# ApexHub Premium Store — Scaffold

This repository contains a scaffold for a premium app-store web application built with Next.js, TailwindCSS and Supabase.

Quick start

1. Copy .env.example to .env.local and fill SUPABASE keys
2. Install dependencies: npm install
3. Run dev server: npm run dev

What's included
- Next.js app with pages: /, /store, /app/[id], /admin
- TailwindCSS + premium theme tokens
- Supabase client helper and SQL schema
- Demo data in data/apps.json
- WebAudio sound manager scaffold (lib/sound.js)

Deployment
- Host on Vercel and use Supabase for DB & Storage. Configure environment variables on Vercel.

Next steps I will do after your review
- Wire up Supabase CRUD for apps & media
- Protect admin routes with Supabase Auth and role checks
- Integrate Stripe for purchases & signed download links
- Add high-fidelity graphic assets and optimized soundpack (you can provide brand assets or I will add premium demo assets)

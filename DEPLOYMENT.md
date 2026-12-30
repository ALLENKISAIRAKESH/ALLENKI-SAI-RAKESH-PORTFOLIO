# Deploying ALLENKI.SYS (`portfolio-v2`) with Supabase + Vercel

## 1. Supabase Setup (Database + PDF Storage + Admin Auth)
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase Dashboard and run the contents of [`supabase/schema.sql`](supabase/schema.sql).
   - This creates the `experience_items` table, the public `proofs` storage bucket (for Offer Letters & Completion Certificates), and Row-Level Security (RLS) policies.
3. Open **Authentication → Users → Add User** and create your admin login (email + password).
4. Open **Project Settings → API** and copy:
   - **Project URL** (`VITE_SUPABASE_URL`)
   - **anon / public key** (`VITE_SUPABASE_ANON_KEY`)
5. For local development, copy `.env.example` to `.env.local` and paste those two values.

## 2. Vercel Deployment
1. Push `portfolio-v2` to GitHub (make sure `.env.local` is gitignored — never commit secrets).
2. In [vercel.com](https://vercel.com), click **Add New → Project** and import your repository.
3. Set **Root Directory** to `portfolio-v2` (if in a monorepo) or `.` if `portfolio-v2` is the repo root.
   - `vercel.json` automatically configures `framework: vite`, `buildCommand: npm run build`, `outputDirectory: dist`, and SPA rewrites.
4. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click **Deploy**.

## 3. Using the Admin Panel
- Open your live site and click **Admin** in the footer, press `Ctrl+K` → **Open Admin Panel**, or visit `/#admin`.
- Sign in with your Supabase admin email & password.
- Click **Seed 11 Entries** once to populate the database, then upload Offer Letters & Completion Certificates directly from your browser.

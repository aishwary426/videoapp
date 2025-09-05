# YouTube‑lite (Next.js + Supabase) — Free deployable starter

A minimal, production‑ready video site:
- Home: list 5–6 seeded videos (instant play)
- Watch page: responsive HTML5 playback
- Upload page: upload your own MP4s to Supabase Storage (world‑readable), auto‑insert into DB
- Free infra plan: Vercel (frontend/API) + Supabase (DB/Auth/Storage)

> This is a *simple VOD MVP (progressive MP4)* — no transcoding. Use H.264/AAC MP4 for broad device support.

---

## Quick Deploy (free tiers)

### 1) Create Supabase project
1. Go to https://supabase.com → New project.
2. In **Storage → Buckets**, create: **videos** (Public).
3. In **SQL Editor**, run the contents of `supabase/schema.sql` (creates `videos` table and read policy).
4. In **SQL Editor**, run `supabase/seed.sql` (adds 6 playable videos).
5. Get **Project URL** and **anon key** from **Settings → API**.
6. Also copy the **service role key** (server key) from the same page.

### 2) Put this repo on GitHub (or import directly into Vercel)
- If using GitHub: push the folder as a repo.
- If using Vercel import: upload the ZIP when prompted.

### 3) Deploy to Vercel
1. Go to https://vercel.com → Add New… → Project → import this repo.
2. Framework preset: **Next.js**.
3. Add Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
   - `SUPABASE_SERVICE_ROLE_KEY` = your Supabase **service role key** (server secret)
   - `SUPABASE_BUCKET` = `videos`
4. Deploy.
5. Open your public URL (e.g., `https://your-project.vercel.app`). The home page should list seeded videos.

> Upload page: go to `/upload`. Pick an MP4 (H.264 + AAC). On success it appears on the home page and is playable worldwide via the public link.

---

## Local Dev (optional)

```bash
pnpm i        # or npm i / yarn
pnpm dev      # runs Next.js
```
Create `.env.local` (copy from `.env.local.example`).

---

## Notes & Limits
- This demo stores **original MP4** and streams progressively via `<video>`. Use HandBrake/ffmpeg to encode H.264 + AAC for maximum compatibility.
- Free tiers have bandwidth/storage caps. Heavy public traffic may incur costs—monitor usage.
- Content policy is your responsibility (copyright, illegal content, etc.).

---

## Seeded videos (licenses & sources)
- Big Buck Bunny (CC BY 3.0) — Blender Foundation  
- Sintel (CC BY 3.0) — Blender Foundation  
- Elephants Dream (CC BY 2.5/3.0) — Blender Foundation  
- Tears of Steel (CC BY 3.0) — Blender Foundation  
- NASA UHD clips (Public Domain) — NASA

See `supabase/seed.sql` for file URLs.
# Financial Briefing Web App

Professional-grade dashboard for US stocks and futures traders, featuring:

- Midnight Indigo dark mode dashboard with Cream Off-White text.
- Live-style Nasdaq/S&P 500 futures ticker in the header.
- KO | EN instant language toggle for UI and summaries.
- KST briefing schedule (07:00, 16:00, 21:30, Sunday weekly outlook).
- Smart-filtered financial headlines with external source links.
- Supabase persistence and Edge Function workflow for scheduled ingestion.

## Stack

- React + Vite
- Tailwind CSS
- lucide-react
- Supabase (DB + Edge Functions)

## Local Run

```bash
npm install
npm run dev
```

Create `.env` from `.env.example` and set Supabase keys.


## Quick Preview (No npm install)

If package installation is blocked in your environment, you can still preview the UI:

```bash
python3 -m http.server 4173
# open http://127.0.0.1:4173/preview.html
```

This preview mirrors the dark-mode layout, bilingual toggle, ticker panel, and filtered news card experience.

> Reliability note: the same file is also shipped at `public/preview.html`, so it remains available in built/deployed output (`dist/preview.html`) for GitHub Pages/Vercel/Netlify.

## Online Preview Deployment

This repo now includes one-command hosting setups for **GitHub Pages**, **Vercel**, and **Netlify** so you can share a live preview URL quickly.

- Deployed static preview path: `/preview.html` (for Pages: `https://<github-username>.github.io/<repo-name>/preview.html`).

### 1) GitHub Pages (auto deploy from Actions)

- Workflow file: `.github/workflows/deploy-preview.yml`
- Trigger: push to `work`, `main`, or `master`
- Expected preview URL format: `https://<github-username>.github.io/<repo-name>/`

Setup steps:
1. Push this repository to GitHub.
2. Go to **Settings → Pages** and set **Source: GitHub Actions**.
3. Push a commit (or run the workflow manually).
4. Open the URL printed in the workflow deploy step.

### 2) Vercel (zero-config from this repo)

- Config file: `vercel.json`
- Import the repository into Vercel and deploy.
- Vercel will generate a public preview URL automatically.

### 3) Netlify (zero-config from this repo)

- Config file: `netlify.toml`
- Import the repository into Netlify and deploy.
- Netlify will generate a public preview URL automatically.

## Supabase Notes

- Recommended project region: **Asia Pacific (Tokyo/Seoul)**.
- Table expected by frontend:

```sql
create table if not exists briefing_items (
  id uuid primary key default gen_random_uuid(),
  source text not null,
  title text not null,
  content text not null,
  link text not null,
  published_at timestamptz not null default now()
);
```

- Deploy edge function:

```bash
supabase functions deploy fetch-briefings --project-ref <project_ref>
```

- Example cron trigger:
  - `0 22 * * *` UTC (07:00 KST)
  - `0 7 * * *` UTC (16:00 KST)
  - `30 12 * * *` UTC (21:30 KST)
  - `0 12 * * 0` UTC (Sunday weekly prep)

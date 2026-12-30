# All Tools Zahr

React + Vite workspace. Default theme: Dark.

## Run locally

```bash
npm install
npm run dev
```

## Vercel environment variables

Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `OPENROUTER_API_KEY`, `JEREXD_API_KEY`, `JEREXD_BASE_URL`, and `APP_URL` in Vercel Project Settings. Keep provider keys server-side.

## Integrated modules

- Supabase email/password sign-up, sign-in, session restore, and sign-out. Enable Email provider in Supabase Auth.
- OpenRouter chat proxy with upstream error handling.
- Jerexd Maker catalog based on the documented Maker routes, with GET/POST support and server-side API key injection.
- Jerexd downloader routes for TikTok, Instagram, X/Twitter, Facebook, YouTube, YouTube MP3, and Snack Video.
- Browser-based developer utilities.
- Seven independent theme classes.

Maker parameters must match the current Jerexd endpoint documentation. The API provider can change parameter requirements or endpoint availability.

# Supriya Gali — Portfolio

Personal portfolio built with Next.js 15, React 19, TypeScript, and Motion.

## Features
- Crossfading Day/Night background video and theme toggle (`localStorage` persisted)
- Custom calligraphic `Sg` SVG monogram and adaptive `icon.svg` favicon
- `Cmd/Ctrl + K` command palette for jumping across sections, projects, and links
- Research and Projects showcase with expandable case-study panels
- Live GitHub section with night-sky contribution graph, accessible grid fallback, and language breakdown (`/api/github`)
- Contact form backed by `/api/contact`

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Production Build
```bash
npm run build
npm run start
```

## Optional Environment Variables
Create `.env.local` (or set in your hosting provider) to enable:
- `GITHUB_TOKEN` — Server-side GitHub GraphQL API token for higher rate limits and exact byte-level language metrics.
- `RESEND_API_KEY` (or `WEB3FORMS_ACCESS_KEY` / `FORMSPREE_ENDPOINT`) — Forwards contact form submissions directly to email.
- `NEXT_PUBLIC_SITE_URL` — Canonical site URL used in `sitemap.xml` and `robots.txt`.

# Mokaliki — corporate website

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS 4 · Motion · Decap CMS.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Pages

8 corporate pages: Home, About, Services (+ 7 service detail pages), Industries, Projects, Partners & Clients, Request a Quote, Contact.
2 legal pages: Privacy Policy (NDPA 2023), Terms of Use. Plus a 404 page, `sitemap.xml`, `robots.txt`, OG image and JSON-LD.

## Content management

All copy lives in `src/content/*.json`, edited through Decap CMS at `/admin`:

- **Local:** run `npm run cms` next to `npm run dev`, then open http://localhost:3000/admin.
- **Production:** deploy to Netlify, enable Identity + Git Gateway, and invite editors. Or switch `backend` in
  `public/admin/config.yml` to `github` for GitHub login (works on Vercel too).

Saving in the CMS commits to the repo and triggers a rebuild. Logos and project photos upload to `public/uploads`;
until a logo is uploaded, a clean typographic wordmark is shown.

## Forms & WhatsApp

Quote and contact forms POST to `/api/enquiry` (zod validation, honeypot, rate limit) and email via Resend —
copy `.env.example` to `.env.local`. After submission, users can continue the conversation on WhatsApp with a
pre-filled summary. A floating WhatsApp button appears on every page; the number is set in Site settings.

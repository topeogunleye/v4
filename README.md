# Temitope Ogunleye · portfolio

Personal site for Temitope Ogunleye, a full-stack engineer (fintech) in Lagos.
Live at https://topeloba.netlify.app

The layout takes cues from [Brittany Chiang's](https://brittanychiang.com/) portfolio (sticky left column, scroll-spy nav, hover-dimmed lists, cursor glow) and the case-study structure of [David John's](https://davidjohn.futurdevs.com/) site (problem, what I did, result; how I work; FAQ).

## Stack

Next.js 15 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 3 · Inter

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Edit content

All copy lives in [`lib/content.ts`](lib/content.ts) and site-wide settings (name, email, socials, booking link) in [`lib/site.ts`](lib/site.ts). Search for `TODO(tope)` to find items that need real data:

- Microverse job title and dates
- Writing: add posts to `posts`
- Testimonials: add real ones to `testimonials` (the section stays hidden while empty)
- `bookingUrl` in `lib/site.ts` to show a "Book a call" button

## Deploy

Netlify builds with `npm run build` and publishes `out` (see [`netlify.toml`](netlify.toml)).

Licensed under MIT. The site started as a fork of [bchiang7/v4](https://github.com/bchiang7/v4) (MIT); the code has since been rewritten.

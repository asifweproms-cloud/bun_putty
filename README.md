# Bun & Patty — Restaurant Website (Next.js)

Premium restaurant website for **Bun & Patty**, ByWard Market, Ottawa.
Built with Next.js (App Router) + TypeScript and plain CSS. Content width is
capped at 1440px and centered.

## What's inside

- Header with large logo, sticky nav and Order Online button
- Dark premium hero with combo shot and the "Make it a combo — any burger + side = FREE drink" deal
- Combo deal section with steps and cola photo
- Signature favourites (smashed beef, crispy chicken, loaded bowls)
- Menu Favourites — 5 items in 5 columns on desktop
- Full menu with category tabs and exact prices (`data/menu.ts`)
- Menu boards section with click-to-enlarge lightbox
- Craft/about with chef and counter photos
- Gallery with the 6 best interior/food photos (lightbox)
- Visit Us with storefront photo, address, phone, Instagram, directions and Uber Eats ordering
- SEO metadata + OpenGraph in `app/layout.tsx`

## Project structure

```
app/
  layout.tsx      Root layout, fonts, SEO metadata
  page.tsx        Home page composition
  globals.css     All styling (plain CSS, no framework)
components/
  Header.tsx      Sticky header + mobile nav
  Sections.tsx    Hero, Deal, Signatures, Menu, Boards, Craft, Gallery, Visit, Footer
  MenuTabs.tsx    Menu category tabs (client)
  Boards.tsx      Menu boards + lightbox (client)
  Gallery.tsx     Gallery + lightbox (client)
  Lightbox.tsx    Shared lightbox overlay (client)
data/
  menu.ts         All menu data, prices, links (typed)
public/images/    Optimized website images
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Deploy on Vercel

Option A — Vercel dashboard:
1. Push this folder to a GitHub repository.
2. Go to https://vercel.com/new and import the repository.
3. Framework preset: **Next.js** (auto-detected). No environment variables needed.
4. Click **Deploy**.

Option B — Vercel CLI:
```bash
npm i -g vercel
vercel
vercel --prod
```

## Editing content

- Menu items and prices: `data/menu.ts`
- Phone, Instagram, ordering and directions links: top of `data/menu.ts`
- Images: replace files in `public/images/` (keep the same file names)
- Colors and layout: `app/globals.css`

Note: opening hours and a hero video were not supplied yet, so they are not
shown on the site. Add them in `components/Sections.tsx` (Visit section / Hero)
when available.

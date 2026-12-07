# The Soya Chaap Co. - Order-first landing page

An order-first homepage for laptop and mobile. The first screen (hero) stays pinned while About, Gallery, Reviews and the footer slide up over it. Every part of the page pushes visitors to the ordering site.
Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript.

## 1. Fill in app/config.ts (do this first)
Everything the restaurant needs to check lives in this one file:
- `ORDER_URL`: the real ordering link (every order button points here)
- `WHATSAPP_NUMBER`: digits only with country code, e.g. 919876543210
- `ORDER_BENEFITS`, `PROOF`: the lines around the order button
- `CONTACT`: phone, address, Google Maps link, opening hours
- `SOCIAL`: Instagram etc. (leave "" to hide one)
- `REVIEWS`, `GOOGLE_RATING`: paste REAL reviews only

## 2. Run locally
Needs Node.js 20.9 or newer (check with `node -v`).

```bash
npm install
npm run dev          # open http://localhost:3000
```

Production check:
```bash
npm run build
npm start
```

## 3. Push to GitHub
```bash
git init
git add .
git commit -m "The Soya Chaap Co. landing page"
git branch -M main
git remote add origin https://github.com/<your-account>/the-soya-chaap-co.git
git push -u origin main
```

## 4. Deploy on Vercel
1. vercel.com → **Add New → Project** → import the GitHub repo.
2. Leave every setting on default (Vercel detects Next.js automatically). No environment variables needed.
3. **Deploy.** Every later `git push` redeploys automatically.
4. To use the restaurant's domain: Project → **Settings → Domains**.

## What's where
| File | What it does |
|---|---|
| `app/config.ts` | Ordering link, open-in-new-tab switch, location text |
| `app/page.tsx` | Puts the page together (pinned hero, then sections) |
| `app/components/Hero.tsx` | First screen, mobile and laptop versions |
| `app/components/HeroStage.tsx` | Pins the hero and dims it as sections cover it |
| `app/components/About.tsx` | Our story section |
| `app/components/Gallery.tsx` | Photo grid (add photos to the SHOTS list) |
| `app/components/Reviews.tsx` | Review cards + Google reviews button |
| `app/components/Footer.tsx` | Final order prompt, location, hours, contact, socials |
| `app/components/FloatingBar.tsx` | Order bar that appears after the hero (top on laptop, bottom on mobile) |
| `app/components/ui.tsx` | Shared buttons, logo, veg mark, ticker |
| `app/SlideToOrder.tsx` | Mobile "slide to order" control (drag or tap) |
| `app/OrderCursor.tsx` | Laptop: spinning "Order now" badge as the cursor; clicking empty space in the landing section orders |
| `app/globals.css` | Brand colours (`--color-chaap-red: #ce3027`) and animations |
| `app/layout.tsx` | Page title, Google/share description, fonts |
| `app/icon.png` | Browser tab icon |
| `public/images/` | Photos and the white logo |

Fonts (Anton + Inter) are bundled in `app/fonts/`, so nothing loads from Google Fonts.

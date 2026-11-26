# The Soya Chaap Co. — Order-first landing page

A single-screen homepage (no scrolling) for laptop and mobile, built to send every visitor to the ordering site.
Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript.

## 1. Set the ordering link (do this first)
Open `app/config.ts` and replace `ORDER_URL` with the real ordering link.
Every clickable element on the page points there.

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
| `app/page.tsx` | Page layout and copy (mobile and laptop sections) |
| `app/SlideToOrder.tsx` | Mobile "slide to order" control (drag or tap) |
| `app/OrderCursor.tsx` | Laptop: spinning "Order now" badge as the cursor; click anywhere to order |
| `app/globals.css` | Brand colours (`--color-chaap-red: #ce3027`) and animations |
| `app/layout.tsx` | Page title, Google/share description, fonts |
| `app/icon.png` | Browser tab icon |
| `public/images/` | Photos and the white logo |

Fonts (Anton + Inter) are bundled in `app/fonts/`, so nothing loads from Google Fonts.

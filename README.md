# Nava's Barber Shop — Website Mockup

> Professional website mockup for Nava's Barber Shop, Corona, CA.  
> Built with **Next.js 15 + Tailwind CSS** — ready for Vercel deployment.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Edit Business Information

All business content is centralized in **one file**:

📁 `lib/business-data.ts`

You can edit:
- Business name, tagline, description
- Phone number and email
- Address and directions URL
- Hours (including special hours)
- Services (name, description, price)
- Team members (name, photo, booking link)
- FAQ questions and answers
- Review themes and stats
- Trust points / why choose us
- Gallery images
- CTAs and booking links
- SEO title, description, and keywords
- Brand colors

After editing, save the file and redeploy.

---

## How to Replace Photos

1. Add your photos to the `public/` folder (use `.webp` or `.png` format)
2. Update the image paths in `lib/business-data.ts`:
   - `GALLERY` array → update `src` values
   - `SERVICES` array → update `image` values
   - `TEAM` array → update `image` values
3. For the hero background, replace `public/hero-bg.png`

---

## How to Deploy to Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and create a new project
3. Import the GitHub repo
4. Click Deploy — Vercel auto-detects Next.js
5. Your site will be live at `your-project.vercel.app`
6. To connect a custom domain, go to Settings → Domains

---

## Sales Demo Features

This mockup includes an interactive sales demo overlay (the 🎯 button in the bottom-right corner):

- **Before vs After** — Shows how the redesign improves the online presence
- **SEO Highlights** — Visually outlines all SEO elements on the page
- **Edit Mode** — Lets the viewer simulate editing headlines, text, etc.
- **SEO Details** — Lists all local SEO features built into the site

**To remove demo features for production:**
1. Delete `components/DemoOverlay.tsx`
2. Remove the `<DemoOverlay />` import and tag from `app/page.tsx`
3. Optionally remove `<StickyMobileCTA />` if not needed
4. Remove demo-related CSS classes from `app/globals.css`

---

## Tech Stack

- [Next.js 15](https://nextjs.org/) — React framework
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- Google Fonts (Poppins + Inter)

---

## Files to Confirm with Business Owner

Items marked with `[TO CONFIRM]` or `[CONFIRM ...]` in `lib/business-data.ts`:
- Email address
- Exact Booksy URL
- Facebook / Instagram links
- Google Business Profile URL
- Service pricing
- Holiday/special hours
- Team photos
- Individual barber booking URLs

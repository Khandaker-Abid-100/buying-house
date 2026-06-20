# BD Sourcing – Next.js Website

A modern, responsive Next.js (App Router + TypeScript + Tailwind CSS v4) website for **BD Sourcing**, a garments buying house based in Dhaka, Bangladesh.

## Pages

- **Home** (`/`) - Hero, About, Services, Products, Factory Network, Process, Sustainability, CTA
- **About** (`/about`) - Our Story, Milestones, Mission & Values, Why Choose Us, Team, Stats
- **Contact** (`/contact`) - Reach cards, contact form with validation, FAQ accordion

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## Project Structure

```
bd-sourcing-next/
  app/
    layout.tsx       - Root layout (Navbar, Footer, WhatsApp button)
    page.tsx          - Home page
    globals.css       - Global styles, fonts, animations
    about/page.tsx    - About page
    contact/page.tsx  - Contact page
  components/
    Navbar.tsx        - Responsive navbar with mobile menu
    Footer.tsx        - Footer with links and contact info
    WhatsAppFAB.tsx   - Floating WhatsApp button
  public/             - Static assets
```

## Contact Information

- WhatsApp: +880 1759 921 341
- Emails:
  - CEO: parvez@bdsourcing.net
  - Managing Director: zai@bdsourcing.net
  - Chairman: belayet@bdsourcing.net
- Address: Uttara, Dhaka-1230, Bangladesh

## Logo

The logo is loaded from Cloudinary:
https://res.cloudinary.com/dvoetgggv/image/upload/v1781378037/Logo-FB_Profile.jpg_ctym4m.jpg

To use a local logo instead, place an image file in the `public/` folder and update the `src` prop in `components/Navbar.tsx` and `components/Footer.tsx`.

## Contact Form Email Setup

The contact form at `/contact` sends submissions to **all three** team emails (parvez@, zai@, belayet@bdsourcing.net) using [Resend](https://resend.com).

### 1. Get a free Resend API key

1. Sign up at https://resend.com (free tier: 3,000 emails/month, 100/day)
2. Go to API Keys and create a new key
3. Copy the key (starts with `re_`)

### 2. Add the key to your project

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and paste your key:

```
RESEND_API_KEY=re_your_actual_key_here
```

Restart `npm run dev` after adding the key.

### 3. (Recommended) Verify your domain in Resend

By default the API route sends from `onboarding@resend.dev`, which works immediately but has stricter limits. For production, verify `bdsourcing.net` in Resend's dashboard (Domains tab, add the DNS records they give you), then update the `from` field in `app/api/contact/route.ts`:

```ts
from: 'BD Sourcing Website <inquiries@bdsourcing.net>',
```

### 4. How it works

- User fills out the form on `/contact` and clicks "Send Message"
- The form POSTs to `/api/contact` (a Next.js API route, `app/api/contact/route.ts`)
- That route validates the data server-side and calls Resend to email all three recipients at once
- The sender's email is set as the reply-to address, so replying in your inbox goes straight back to the customer
- On success, the UI shows the "Message Sent!" confirmation screen

### Deploying

If you deploy to Vercel (recommended for Next.js), add `RESEND_API_KEY` under Project Settings → Environment Variables. The `.env.local` file is never uploaded or committed.

## Notes

- All pages are fully responsive (mobile, tablet, desktop).
- The contact form validates on both the client and server, and emails all three recipients via Resend (see setup above).
- Update the WhatsApp number, emails, and content as your business details change.

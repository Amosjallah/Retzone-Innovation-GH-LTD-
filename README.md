# Retzone Innovation (GH) LTD — Corporate Web Platform

Futuristic, enterprise-grade marketing site for Retzone Innovation: digital commerce, retail systems, and innovation consulting across Ghana and Africa.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **next-themes** (dark / light)
- **lucide-react** (icons)

## Prerequisites

- Node.js **20+** (LTS recommended)
- **npm** (ships with Node)

## Setup

```bash
cd "Retzone Innovation (GH) LTD"
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Project layout

- `src/app/` — routes (`/`, `/services`, `/solutions`, `/about`, `/projects`, `/blog`, `/contact`, `/privacy`, `/terms`)
- `src/components/` — UI sections, layout, motion, chat, search, booking, quotes
- `src/lib/site-data.ts` — company copy, navigation, blog stubs, case studies
- `src/context/app-preferences.tsx` — language & currency UI state

## Configuration

- **Images**: remote patterns for `images.unsplash.com` are set in `next.config.ts`.
- **Brand / contact**: edit `src/lib/site-data.ts` (phone, address, social links, metadata base URL in `src/app/layout.tsx`).

## Notes

- Forms (newsletter, contact) are front-end demos; wire them to your CRM, email API, or form backend when ready.
- The map embed targets **Accra Central**; replace the iframe `src` if you need a pinned headquarters coordinate.

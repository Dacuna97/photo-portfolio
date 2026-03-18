# CLAUDE.md — Photo Portfolio Codebase Guide

This file provides context for AI assistants working in this repository.

## Project Overview

A photography portfolio site built with Astro v5, featuring:
- Bilingual support (English/Spanish)
- Cloudinary-hosted or local images
- Photobook catalog with purchase forms (Resend email)
- Protected cloud upload interface
- Deployed to Vercel (server-side rendering)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Astro v5.17 with `output: 'server'` |
| UI components | React v19 (islands) + shadcn/ui (new-york style) |
| Styling | Tailwind CSS v4 |
| Image hosting | Cloudinary (optional) or local Astro assets |
| Email | Resend API |
| Deployment | Vercel (`@astrojs/vercel` adapter) |

## Repository Structure

```
src/
├── components/           # Astro + React components
│   ├── BookPurchaseForm.astro
│   ├── Lightbox.astro
│   └── ui/               # shadcn-style React primitives
├── config/
│   └── site.ts           # Site-wide metadata (name, role, URLs)
├── content/              # Astro Content Collections
│   ├── config.ts         # Zod schemas for photos and books
│   ├── photos/           # *.md frontmatter photo entries
│   └── books/            # *.md frontmatter book entries + images/
├── i18n/
│   ├── config.ts         # Locale list, path helpers, locale detection
│   └── ui.ts             # All UI translation strings (en/es)
├── layouts/
│   └── SiteLayout.astro  # Root layout: header, nav, footer, lang switcher
├── lib/
│   ├── cloudinary.ts          # URL builder with auto transforms
│   ├── cloudinary-gallery.ts  # Fetch + organize Cloudinary folders
│   ├── photos.ts              # Sort, categorize, slugify photos
│   ├── upload-auth.ts         # SHA256 cookie-based session
│   └── utils.ts               # cn() (clsx + tailwind-merge)
├── pages/
│   ├── index.astro            # Root redirect to /en/
│   ├── [lang]/                # All user-facing localized pages
│   │   ├── index.astro
│   │   ├── gallery.astro
│   │   ├── gallery/[category].astro
│   │   ├── books/index.astro
│   │   ├── books/[slug].astro
│   │   └── upload.astro
│   └── api/                   # Server API endpoints
│       ├── book-order.ts
│       └── upload/{login,logout,sign}.ts
└── styles/
    └── global.css             # Tailwind imports + custom animations/fonts
```

## Development Commands

```bash
npm run dev          # Start Astro dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run new:photo    # CLI helper to scaffold a new photo entry
```

## Environment Variables

All required vars are documented in `.env.example`:

```
PUBLIC_CLOUDINARY_CLOUD_NAME   # Cloudinary cloud name (public)
CLOUDINARY_API_KEY             # Cloudinary API key (server-only)
CLOUDINARY_API_SECRET          # Cloudinary API secret (server-only)
UPLOAD_PASSWORD                # Password for /upload page
UPLOAD_AUTH_SECRET             # Secret for session cookie signing
RESEND_API_KEY                 # Resend email API key
BOOK_ORDER_FROM_EMAIL          # Sender email for book orders
BOOK_ORDER_FROM_NAME           # Optional sender display name
BOOK_ORDER_TO_EMAIL            # Recipient email for book orders
```

Variables prefixed `PUBLIC_` are safe to expose to the browser. All others are server-only.

## Key Conventions

### Routing & Internationalization

- All user-facing pages live under `src/pages/[lang]/` (`en` or `es`).
- Non-locale top-level pages (e.g., `src/pages/gallery.astro`) redirect to the locale-prefixed URL, preserving query params.
- Helper functions in `src/i18n/config.ts`: `getLocaleFromPath()`, `getLocalizedPath()`, `useTranslations()`.
- All UI strings must be added to `src/i18n/ui.ts` under both `en` and `es` keys before use.

### Content Collections

Photo entries live in `src/content/photos/*.md` with this frontmatter schema:

```yaml
title: "Photo Title"
alt: "Accessible description"
description: "Optional caption"
image: ../../assets/photo.jpg   # local OR omit if using Cloudinary
cloudinaryPublicId: "folder/photo-id"  # optional Cloudinary alternative
category: "landscape"           # used for gallery grouping & URLs
orientation: "landscape"        # "landscape" | "portrait" | "square"
featured: false
location: "Spain"               # optional
shotAt: 2024-06-01              # optional date
order: 10                       # lower = first
```

Book entries live in `src/content/books/*.md`. Each book has two files — one per locale — linked by `translationKey`.

### Image Handling

- Prefer Cloudinary for production images. The `src/lib/cloudinary.ts` builder applies `f_auto,q_auto:good,dpr_auto,c_limit` transforms automatically.
- For local images use Astro's `<Image>` component (automatic WebP conversion + responsive sizes).
- Never hardcode Cloudinary URLs — always use `getCloudinaryUrl()` from `src/lib/cloudinary.ts`.

### Styling

- Tailwind CSS v4. Custom theme tokens defined in `src/styles/global.css`:
  - Colors: `paper`, `sand`, `ink`, `mist`, `forest`
  - Fonts: `Cormorant Garamond` (headings), `Manrope` (body)
- Use `cn()` from `src/lib/utils.ts` for conditional/merged class names.
- shadcn components live in `src/components/ui/`. Add new ones via the shadcn CLI: `npx shadcn@latest add <component>`.

### API Routes

All API routes are in `src/pages/api/` and use Astro's server endpoint format:

```ts
import type { APIRoute } from 'astro';
export const POST: APIRoute = async ({ request }) => { ... };
```

- Always validate input and sanitize HTML before use in emails.
- Use `Response` with appropriate status codes and `Content-Type` headers.

### Upload Authentication

The `/upload` page is protected by a simple SHA256-based session:
- `UPLOAD_PASSWORD` is hashed with `UPLOAD_AUTH_SECRET` on login.
- Session stored in an `httpOnly`, `sameSite: strict` cookie for 30 days.
- `src/lib/upload-auth.ts` provides `isAuthenticated()` and session helpers.

### Path Aliases

`@/*` maps to `src/*` — always use this alias for imports within `src/`.

```ts
import { cn } from '@/lib/utils';
import { siteConfig } from '@/config/site';
```

## Adding Content

### New photo entry

```bash
npm run new:photo -- --title "My Photo" --category "landscape"
```

Or create `src/content/photos/my-photo.md` manually with the schema above.

### New book

Create two files in `src/content/books/`:
- `XX-book-slug.md` (English, `locale: en`)
- `XX-book-slug-es.md` (Spanish, `locale: es`)

Both must share the same `translationKey` value.

## External Services

| Service | Purpose | Docs |
|---|---|---|
| Cloudinary | Image hosting & transforms | `docs/cloudinary-setup.md` |
| Resend | Transactional email (book orders) | resend.com/docs |
| Vercel | Hosting & serverless functions | vercel.com/docs |

## What to Avoid

- Do not use `export const prerender = true` on pages that read environment variables at runtime (upload, API routes).
- Do not hardcode locale strings — always reference `src/i18n/ui.ts`.
- Do not bypass the `cn()` utility for conditional classes; it handles Tailwind merge conflicts.
- Do not add new top-level pages without also adding locale-prefixed equivalents under `[lang]/`.
- Do not commit `.env` files — use `.env.example` to document new variables.

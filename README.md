# Minimal Photography Portfolio (Astro + Tailwind + shadcn)

A minimal portfolio site for showcasing photography work, photobooks, and Instagram.

## Stack
- Astro
- Tailwind CSS
- shadcn-style UI setup (`components.json`, `cva`, `clsx`, `tailwind-merge`)
- Vercel adapter (`@astrojs/vercel`)

## Run locally
```bash
npm install
npm run dev
```

## Private uploader
- Open `/upload`
- Login with `UPLOAD_PASSWORD`
- Upload files directly to Cloudinary
- Copy generated `cloudinaryPublicId` into `src/content/photos/*.md`
- Or auto-generate the markdown file:
  `npm run new:photo -- --id portfolio/your-public-id`

## Auto-create photo entry
```bash
npm run new:photo -- --id portfolio/your-public-id
```

Optional args:
- `--title "Your title"`
- `--alt "Accessible description"`
- `--featured true`
- `--category "Egypt"`
- `--orientation "horizontal"` or `--orientation "vertical"`
- `--location "Santiago"`
- `--shotAt "2026"`
- `--order 12`

## Content workflow
### Photos
- Upload files to `src/assets/photos/`
- Add one entry per photo in `src/content/photos/*.md`
- Or upload to Cloudinary and use `cloudinaryPublicId` in the photo entry.
- Set `category` to create dedicated collection pages like `/gallery/egypt`.
- Optional `orientation` (`horizontal`/`vertical`) can force wrapper layout for cloud-hosted images.

### Photobooks
- Edit entries in `src/content/books/*.md`
- One published and one upcoming example are included.
- Optional Cloudinary cover support via `coverCloudinaryPublicId`.

### Instagram
Update your profile URL in:
- `src/config/site.ts` (`instagramUrl`)

## Image quality recommendation
Best default inside this project:
- Keep source files in `src/assets/photos/`
- Let Astro optimize via `<Image />` (already configured in pages)

For bigger archives and easier remote uploads, Cloudinary is already supported in this project.
- Add Cloudinary and upload auth vars in `.env` (see `.env.example`)
- Use `cloudinaryPublicId` in photo entries
- Setup guide: `docs/cloudinary-setup.md`

## Deploy to Vercel
1. Push this repo to GitHub.
2. In Vercel, click **New Project** and import the repo.
3. Framework preset: **Astro** (auto-detected).
4. Build command: `npm run build`.
5. Add environment variables from `.env.example` in Vercel project settings.

Vercel will deploy each push automatically.

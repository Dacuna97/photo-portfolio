# Cloudinary Setup

## 1) Create your Cloudinary account
Create an account and get your `cloud name` from the dashboard.

## 2) Set environment variables
Create a local `.env` file from `.env.example` and set:

```bash
PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
UPLOAD_PASSWORD=choose_a_strong_password
UPLOAD_AUTH_SECRET=another_long_random_secret
```

## 3) Use the protected uploader
Visit `/upload` in your site, enter your password, and upload images.

The uploader creates signed Cloudinary uploads and returns each `public_id` to paste in your content files.

## 4) Upload photos manually (optional)
You can still upload full-quality images to Cloudinary Media Library directly (for example into folder `portfolio/`).

## 5) Use `cloudinaryPublicId` in content
In each photo file in `src/content/photos/*.md`, use:

```md
---
title: Example
alt: Example alt text
cloudinaryPublicId: portfolio/example-photo
featured: false
order: 10
---
```

Do not include `image:` when using Cloudinary.

### One-command entry generation
Instead of writing the markdown manually:

```bash
npm run new:photo -- --id portfolio/your-public-id
```

Optional flags:
- `--title "Your title"`
- `--alt "Accessible description"`
- `--featured true`
- `--location "Santiago"`
- `--shotAt "2026"`

## 6) Photobook covers (optional)
In `src/content/books/*.md` use:

```md
coverCloudinaryPublicId: portfolio/book-cover
```

## Notes
- This project automatically adds responsive `srcset` URLs with Cloudinary transformations (`f_auto,q_auto,dpr_auto`).
- Keep your archival originals outside git.
- Only push metadata files (`.md`) to the repo.
- `/upload` is protected with a password cookie. Only authenticated users can request upload signatures.

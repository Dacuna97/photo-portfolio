# Image Upload Workflow (Quality First)

## Where to upload images
Use `src/assets/photos/` for your original files.
Astro optimizes these automatically into responsive WebP images at build time.

## Recommended export settings
- File format: JPG or PNG master file.
- Color profile: sRGB.
- Long edge: 3200px to 5000px.
- Compression: 85-92 quality for JPG.
- Keep one archival full-resolution folder outside the project.

## How to publish a new photo
1. Place the image file in `src/assets/photos/`.
2. Create a new markdown file in `src/content/photos/`.
3. Set frontmatter fields (`title`, `alt`, `image`, `order`, etc.).
4. Run `npm run dev` and verify layout + crop.
5. Commit and push; Vercel rebuilds automatically.

## Protected cloud upload option
1. Configure `.env` using `.env.example`.
2. Open `/upload` and login with `UPLOAD_PASSWORD`.
3. Upload files and copy the generated `cloudinaryPublicId`.
4. In `src/content/photos/*.md`, use `cloudinaryPublicId` instead of `image`.

## Scalable option for larger archives
When you want easier cloud uploads and CDN delivery, move to Cloudinary.
- Upload original images to Cloudinary.
- Store the Cloudinary public ID in your content entries (`cloudinaryPublicId`).
- Keep Astro layout unchanged.

This gives excellent quality + automatic transformations + global CDN.

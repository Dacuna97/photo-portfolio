import type { CollectionEntry } from 'astro:content';

export type PhotoEntry = CollectionEntry<'photos'>;
export type PhotoOrientation = 'horizontal' | 'vertical';

const DEFAULT_CATEGORY_NAME = 'Uncategorized';

export function sortPhotosByOrder(photos: PhotoEntry[]): PhotoEntry[] {
  return [...photos].sort((a, b) => a.data.order - b.data.order);
}

export function getPhotoOrientation(photo: PhotoEntry): PhotoOrientation {
  if (photo.data.orientation) {
    return photo.data.orientation;
  }

  const localImage = photo.data.image;
  if (localImage) {
    return localImage.width >= localImage.height ? 'horizontal' : 'vertical';
  }

  return 'horizontal';
}

export function slugifyCategory(input: string): string {
  const normalized = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return normalized || 'uncategorized';
}

export function getPhotoCategoryName(photo: PhotoEntry): string {
  const category = photo.data.category?.trim();
  if (category) {
    return category;
  }

  const location = photo.data.location?.trim();
  if (location) {
    return location;
  }

  return DEFAULT_CATEGORY_NAME;
}

export interface PhotoCategoryCollection {
  name: string;
  slug: string;
  photos: PhotoEntry[];
  count: number;
  cover: PhotoEntry;
}

export function groupPhotosByCategory(photos: PhotoEntry[]): PhotoCategoryCollection[] {
  const categoryMap = new Map<string, { name: string; photos: PhotoEntry[] }>();

  for (const photo of photos) {
    const name = getPhotoCategoryName(photo);
    const slug = slugifyCategory(name);
    const existing = categoryMap.get(slug);

    if (existing) {
      existing.photos.push(photo);
      continue;
    }

    categoryMap.set(slug, { name, photos: [photo] });
  }

  return [...categoryMap.entries()]
    .map(([slug, value]) => {
      const sorted = sortPhotosByOrder(value.photos);
      const cover = sorted.find((photo) => photo.data.featured) ?? sorted[0];

      return {
        name: value.name,
        slug,
        photos: sorted,
        count: sorted.length,
        cover
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

type CloudinaryResource = {
  public_id: string;
  created_at?: string;
  asset_folder?: string;
  width?: number;
  height?: number;
};

type SupportedLocale = 'en' | 'es';

type CloudinaryResourcesResponse = {
  resources?: CloudinaryResource[];
  next_cursor?: string;
};

export type CloudinaryFolderImage = {
  publicId: string;
  createdAt?: string;
  width?: number;
  height?: number;
};

export type CloudinaryFolderSection = {
  name: string;
  label: string;
  images: CloudinaryFolderImage[];
};

function toTitleCase(value: string): string {
  return value
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

const folderLabelTranslations: Record<
  string,
  {
    en: string;
    es: string;
  }
> = {
  egypt: { en: 'Egypt', es: 'Egipto' },
  morocco: { en: 'Morocco', es: 'Marruecos' },
  spain: { en: 'Spain', es: 'Espana' },
  portugal: { en: 'Portugal', es: 'Portugal' },
  documentary: { en: 'Documentary', es: 'Documental' },
  portraits: { en: 'Portraits', es: 'Retratos' },
  portrait: { en: 'Portrait', es: 'Retrato' },
  street: { en: 'Street', es: 'Calle' },
  travel: { en: 'Travel', es: 'Viajes' },
  landscape: { en: 'Landscape', es: 'Paisaje' },
  nature: { en: 'Nature', es: 'Naturaleza' }
};

function translatedFolderLabel(name: string, locale: SupportedLocale): string {
  const normalized = name.trim().toLowerCase();
  const translated = folderLabelTranslations[normalized];

  if (translated) {
    return translated[locale];
  }

  return toTitleCase(name);
}

function firstFolder(publicId: string): string | null {
  const [folder] = publicId.split('/');
  if (!folder || !publicId.includes('/')) {
    return null;
  }

  return folder;
}

function topFolderFromAssetFolder(assetFolder?: string): string | null {
  if (!assetFolder) {
    return null;
  }

  const normalized = assetFolder.trim().replace(/^\/+|\/+$/g, '');
  if (!normalized) {
    return null;
  }

  return normalized.split('/')[0] ?? null;
}

function getCloudinaryAuthHeader(apiKey: string, apiSecret: string): string {
  const token = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');
  return `Basic ${token}`;
}

async function fetchAllResources(): Promise<CloudinaryResource[]> {
  const cloudName = import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME ?? '';
  const apiKey = import.meta.env.CLOUDINARY_API_KEY ?? '';
  const apiSecret = import.meta.env.CLOUDINARY_API_SECRET ?? '';

  if (!cloudName || !apiKey || !apiSecret) {
    return [];
  }

  const authHeader = getCloudinaryAuthHeader(apiKey, apiSecret);
  const allResources: CloudinaryResource[] = [];
  let nextCursor: string | undefined;

  do {
    const endpoint = new URL(`https://api.cloudinary.com/v1_1/${cloudName}/resources/image/upload`);
    endpoint.searchParams.set('max_results', '500');
    if (nextCursor) {
      endpoint.searchParams.set('next_cursor', nextCursor);
    }

    const response = await fetch(endpoint, {
      headers: {
        Authorization: authHeader
      }
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as CloudinaryResourcesResponse;
    allResources.push(...(payload.resources ?? []));
    nextCursor = payload.next_cursor;
  } while (nextCursor);

  return allResources;
}

export async function getCloudinaryFolderSections(
  locale: SupportedLocale = 'en'
): Promise<CloudinaryFolderSection[]> {
  const resources = await fetchAllResources();
  const folderMap = new Map<string, CloudinaryFolderImage[]>();

  for (const resource of resources) {
    const folder = topFolderFromAssetFolder(resource.asset_folder) ?? firstFolder(resource.public_id);
    if (!folder) {
      continue;
    }

    const current = folderMap.get(folder) ?? [];
    current.push({
      publicId: resource.public_id,
      createdAt: resource.created_at,
      width: resource.width,
      height: resource.height
    });
    folderMap.set(folder, current);
  }

  return [...folderMap.entries()]
    .map(([name, images]) => ({
      name,
      label: translatedFolderLabel(name, locale),
      images: images.sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''))
    }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));
}

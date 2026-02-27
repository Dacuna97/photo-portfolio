const cloudName = import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME ?? '';

const DEFAULT_TRANSFORMS = ['f_auto', 'q_auto:good', 'dpr_auto', 'c_limit'];

function normalizePublicId(publicId: string): string {
  return publicId
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

export function isCloudinaryEnabled(): boolean {
  return cloudName.length > 0;
}

export function cloudinaryUrl(publicId: string, width: number): string {
  const transforms = [...DEFAULT_TRANSFORMS, `w_${width}`].join(',');
  const encodedId = normalizePublicId(publicId);
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms}/${encodedId}`;
}

export function cloudinarySrcSet(publicId: string, widths: number[]): string {
  return widths.map((width) => `${cloudinaryUrl(publicId, width)} ${width}w`).join(', ');
}

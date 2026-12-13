export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function assetPath(path: `/${string}`) {
  return `${basePath}${path}`;
}

export function productPath(slug: string) {
  return `/products/${slug}/` as const;
}

export function enquiryPath(slug: string) {
  return `/contact/?fabric=${encodeURIComponent(slug)}` as const;
}

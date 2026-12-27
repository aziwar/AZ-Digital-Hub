/** Single source of truth for the public site URL. */
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.zewar.xyz').replace(/\/+$/, '')

/** The picture a shared link shows: the file route opengraph-image.tsx of that page, described in its language. */
export function shareImage(path: string, alt: string) {
  return { url: `${path}/opengraph-image`, width: 1200, height: 630, type: 'image/png', alt }
}

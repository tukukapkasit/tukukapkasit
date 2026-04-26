// Cloudinary helper to proxy any image URL through Cloudinary CDN
// Uses the "fetch" delivery type for auto-optimization

const CLOUD_NAME = 'dqiviprok'

/**
 * Wraps any image URL through Cloudinary's fetch CDN.
 * Automatically applies:
 * - Auto format (WebP/AVIF where supported)
 * - Auto quality compression
 * - Optional width resizing
 */
export function cloudinaryUrl(
  url: string,
  options?: { width?: number; height?: number; quality?: string }
): string {
  // If it's already a Cloudinary URL, return as-is
  if (url.includes('res.cloudinary.com')) return url

  // If it's empty or a data URI, return as-is
  if (!url || url.startsWith('data:')) return url

  const transforms: string[] = ['f_auto', 'q_auto']

  if (options?.width) transforms.push(`w_${options.width}`)
  if (options?.height) transforms.push(`h_${options.height}`)
  if (options?.quality) transforms.push(`q_${options.quality}`)

  const transformString = transforms.join(',')

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/fetch/${transformString}/${encodeURIComponent(url)}`
}

/**
 * Shorthand for hero/banner images (1600px wide, high quality)
 */
export function heroImage(url: string): string {
  return cloudinaryUrl(url, { width: 1600 })
}

/**
 * Shorthand for product card thumbnails (800px wide)
 */
export function productImage(url: string): string {
  return cloudinaryUrl(url, { width: 800 })
}

/**
 * Shorthand for small thumbnails (400px wide)
 */
export function thumbImage(url: string): string {
  return cloudinaryUrl(url, { width: 400 })
}

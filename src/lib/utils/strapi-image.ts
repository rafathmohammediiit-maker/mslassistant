/**
 * Strapi Image Utilities
 * Helpers for working with Strapi media assets
 */

import { StrapiImage } from '@/lib/types/strapi';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

/**
 * Get full URL for Strapi image
 * @param image - Strapi image object or URL string
 * @param size - Image size: 'thumbnail', 'small', 'medium', 'large', or default
 * @returns Full URL to the image
 */
export function getImageUrl(
  image: StrapiImage | string | null | undefined,
  size: 'thumbnail' | 'small' | 'medium' | 'large' = 'large'
): string {
  if (!image) return '';

  // If it's already a string URL
  if (typeof image === 'string') {
    return image.startsWith('http') ? image : `${STRAPI_URL}${image}`;
  }

  // Try to get sized version first
  if (image.formats?.[size as keyof typeof image.formats]) {
    const format = image.formats[size as keyof typeof image.formats];
    if (format?.url) {
      return format.url.startsWith('http') ? format.url : `${STRAPI_URL}${format.url}`;
    }
  }

  // Fall back to main image URL
  if (image.url) {
    return image.url.startsWith('http') ? image.url : `${STRAPI_URL}${image.url}`;
  }

  return '';
}

/**
 * Get image alt text from Strapi image object
 * @param image - Strapi image object
 * @returns Alt text or empty string
 */
export function getImageAlt(image: StrapiImage | null | undefined): string {
  if (!image) return '';
  return image.alternativeText || image.caption || image.name || '';
}

/**
 * Get image dimensions for responsive images
 * @param image - Strapi image object
 * @param size - Image size
 * @returns Width and height
 */
export function getImageDimensions(
  image: StrapiImage | null | undefined,
  size: 'thumbnail' | 'small' | 'medium' | 'large' = 'large'
): { width: number; height: number } {
  if (!image) return { width: 1, height: 1 };

  // Try to get sized version first
  if (image.formats?.[size as keyof typeof image.formats]) {
    const format = image.formats[size as keyof typeof image.formats];
    if (format) {
      return {
        width: format.width || image.width || 1,
        height: format.height || image.height || 1,
      };
    }
  }

  // Fall back to main dimensions
  return {
    width: image.width || 1,
    height: image.height || 1,
  };
}

/**
 * Generate Next.js Image component props from Strapi image
 * @param image - Strapi image object
 * @param size - Image size
 * @returns Props for Next.js Image component
 */
export function getImageProps(
  image: StrapiImage | null | undefined,
  size: 'thumbnail' | 'small' | 'medium' | 'large' = 'large'
) {
  const url = getImageUrl(image, size);
  const alt = getImageAlt(image);
  const { width, height } = getImageDimensions(image, size);

  return {
    src: url,
    alt,
    width,
    height,
  };
}

/**
 * Get responsive image srcSet for picture element
 * @param image - Strapi image object
 * @returns srcSet string
 */
export function getResponsiveSrcSet(image: StrapiImage | null | undefined): string {
  if (!image) return '';

  const sizes: Array<['thumbnail' | 'small' | 'medium' | 'large', string]> = [
    ['thumbnail', '150w'],
    ['small', '300w'],
    ['medium', '600w'],
    ['large', '1200w'],
  ];

  return sizes
    .map(([size, descriptor]) => {
      const url = getImageUrl(image, size);
      return url ? `${url} ${descriptor}` : '';
    })
    .filter(Boolean)
    .join(', ');
}

/**
 * Format file size in human-readable format
 * @param bytes - File size in bytes
 * @returns Formatted size string
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Get download link for Strapi file
 * @param fileUrl - File URL from Strapi
 * @returns Full URL to the file
 */
export function getFileUrl(fileUrl: string | null | undefined): string {
  if (!fileUrl) return '';
  return fileUrl.startsWith('http') ? fileUrl : `${STRAPI_URL}${fileUrl}`;
}

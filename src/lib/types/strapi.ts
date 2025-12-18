/**
 * Strapi API Types
 * Defines TypeScript interfaces for all Strapi content types
 */

// Common Strapi API response structure
export interface StrapiResponse<T> {
  data: T;
  meta?: Record<string, any>;
}

export interface StrapiListResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Strapi Pagination params
export interface PaginationParams {
  pageSize?: number;
  page?: number;
  sort?: string[];
  filters?: Record<string, any>;
  populate?: string | string[];
}

// Header/Navigation Content
export interface StrapiHeader {
  id: number;
  title: string;
  tagline: string;
  ctaButton: {
    label: string;
    href: string;
  };
  navigationItems: NavItem[];
  createdAt: string;
  updatedAt: string;
}

export interface NavItem {
  id: number;
  label: string;
  href: string;
  children?: NavItem[];
}

// Footer Content
export interface StrapiFooter {
  id: number;
  copyrightText: string;
  sections: FooterSection[];
  socialLinks: SocialLink[];
  createdAt: string;
  updatedAt: string;
}

export interface FooterSection {
  id: number;
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
}

// Solutions Content
export interface StrapiSolution {
  id: number;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  image: StrapiImage;
  features: StrapiFeature[];
  persona: 'field-msl' | 'manager' | 'vp';
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface StrapiFeature {
  id: number;
  title: string;
  description: string;
  icon?: string;
}

// Pages Content
export interface StrapiPage {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  sections: PageSection[];
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface PageSection {
  id: number;
  title: string;
  content: string;
  order: number;
}

// Hero Section Content
export interface StrapiHeroSection {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: StrapiImage;
  createdAt: string;
  updatedAt: string;
}

// Image Asset
export interface StrapiImage {
  id: number;
  name: string;
  alternativeText?: string;
  caption?: string;
  width: number;
  height: number;
  formats: {
    thumbnail?: ImageFormat;
    small?: ImageFormat;
    medium?: ImageFormat;
    large?: ImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string;
  provider: string;
  provider_metadata?: any;
  createdAt: string;
  updatedAt: string;
}

export interface ImageFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  path?: string;
  url: string;
}

// Testimonials
export interface StrapiTestimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company?: string;
  image?: StrapiImage;
  rating?: number;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

// Blog/Articles
export interface StrapiArticle {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  author?: StrapiAuthor;
  category?: StrapiCategory;
  featuredImage?: StrapiImage;
  tags: string[];
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface StrapiAuthor {
  id: number;
  name: string;
  email: string;
  bio?: string;
  avatar?: StrapiImage;
}

export interface StrapiCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

// Resources/Documentation
export interface StrapiResource {
  id: number;
  title: string;
  slug: string;
  description: string;
  resourceType: 'guide' | 'whitepaper' | 'case-study' | 'template' | 'webinar';
  content: string;
  file?: StrapiFile;
  downloadUrl?: string;
  category?: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface StrapiFile {
  id: number;
  name: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  formats?: any;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string;
  provider: string;
  createdAt: string;
  updatedAt: string;
}

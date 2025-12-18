/**
 * Strapi API Service
 * Handles all API calls to Strapi backend
 */

import {
  StrapiResponse,
  StrapiListResponse,
  PaginationParams,
  StrapiHeader,
  StrapiFooter,
  StrapiSolution,
  StrapiPage,
  StrapiHeroSection,
  StrapiTestimonial,
  StrapiArticle,
  StrapiResource,
} from '@/lib/types/strapi';

// Get base URL from environment
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN || '';

interface FetchOptions extends RequestInit {
  params?: PaginationParams;
}

class StrapiService {
  private baseUrl: string;
  private apiToken: string;

  constructor(baseUrl: string = STRAPI_URL, apiToken: string = STRAPI_API_TOKEN) {
    this.baseUrl = baseUrl.replace(/\/$/, ''); // Remove trailing slash
    this.apiToken = apiToken;
  }

  /**
   * Build query string from pagination params
   */
  private buildQueryString(params?: PaginationParams): string {
    if (!params) return '';

    const queryParams = new URLSearchParams();

    if (params.pageSize) queryParams.append('pagination[pageSize]', params.pageSize.toString());
    if (params.page) queryParams.append('pagination[page]', params.page.toString());

    if (params.sort) {
      params.sort.forEach((s) => queryParams.append('sort[]', s));
    }

    if (params.populate) {
      if (Array.isArray(params.populate)) {
        params.populate.forEach((p) => queryParams.append('populate[]', p));
      } else {
        queryParams.append('populate', params.populate);
      }
    }

    if (params.filters) {
      Object.entries(params.filters).forEach(([key, value]) => {
        queryParams.append(`filters[${key}][$eq]`, String(value));
      });
    }

    return queryParams.toString();
  }

  /**
   * Generic fetch method
   */
  private async fetch<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const queryString = this.buildQueryString(options.params);
    const url = `${this.baseUrl}/api${endpoint}${queryString ? '?' + queryString : ''}`;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.apiToken) {
      headers['Authorization'] = `Bearer ${this.apiToken}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        mode: 'cors',
        credentials: 'omit',
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(
          error.error?.message || `Strapi API error: ${response.status} ${response.statusText}`
        );
      }

      return await response.json();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      
      // Better error messages for debugging
      if (errorMessage.includes('Failed to fetch')) {
        console.error(
          `Strapi Connection Error for ${endpoint}:`,
          `\n- Strapi URL: ${this.baseUrl}`,
          `\n- Check if Strapi is running and accessible`,
          `\n- If using Strapi Cloud, verify CORS is enabled`,
          `\n- Original error:`,
          error
        );
      } else {
        console.error(`Strapi API error for ${endpoint}:`, error);
      }
      
      throw error;
    }
  }

  // ============ Header/Navigation ============
  async getHeader(params?: PaginationParams): Promise<StrapiResponse<StrapiHeader>> {
    return this.fetch('/headers', { params });
  }

  // ============ Footer ============
  async getFooter(params?: PaginationParams): Promise<StrapiResponse<StrapiFooter>> {
    return this.fetch('/footer', { params });
  }

  // ============ Solutions ============
  async getSolutions(params?: PaginationParams): Promise<StrapiListResponse<StrapiSolution>> {
    const data: any = await this.fetch('/solutions', {
      params: {
        populate: ['image', 'features'],
        ...params,
      },
    });
    
    // Clean features array to ensure only valid feature data
    if (data?.data && Array.isArray(data.data)) {
      return {
        ...data,
        data: data.data.map((solution: any) => ({
          ...solution,
          features: this.cleanFeatures(solution.features),
        })),
      };
    }
    
    return data;
  }

  async getSolutionBySlug(slug: string): Promise<StrapiResponse<StrapiSolution>> {
    const data: any = await this.fetch('/solutions', {
      params: {
        filters: { slug },
        populate: ['image', 'features'],
      },
    });
    
    // Clean features array to ensure only valid feature data
    if (data?.data && Array.isArray(data.data) && data.data[0]) {
      return {
        ...data,
        data: {
          ...data.data[0],
          features: this.cleanFeatures(data.data[0].features),
        },
      };
    }
    
    return data;
  }

  private cleanFeatures(features: any): any[] {
    if (!Array.isArray(features)) return [];
    return features
      .filter((f: any) => {
        if (typeof f === 'string') return true;
        if (f && typeof f === 'object' && f.title && typeof f.title === 'string') return true;
        return false;
      })
      .map((f: any) => {
        // Transform objects to simple { id, title } format
        if (typeof f === 'string') return f;
        if (f && typeof f === 'object') {
          return {
            id: f.id || f.title || '',
            title: f.title || '',
          };
        }
        return f;
      });
  }

  async getSolutionByPersona(persona: string): Promise<StrapiListResponse<StrapiSolution>> {
    return this.fetch('/solutions', {
      params: {
        filters: { persona },
        populate: ['image', 'features'],
      },
    });
  }

  // ============ Pages ============
  async getPages(params?: PaginationParams): Promise<StrapiListResponse<StrapiPage>> {
    return this.fetch('/pages', {
      params: {
        populate: ['sections'],
        ...params,
      },
    });
  }

  async getPageBySlug(slug: string): Promise<StrapiResponse<StrapiPage>> {
    return this.fetch('/pages', {
      params: {
        filters: { slug },
        populate: ['sections'],
      },
    });
  }

  // ============ Hero Sections ============
  async getHeroSection(key: string): Promise<StrapiResponse<StrapiHeroSection>> {
    return this.fetch('/hero-sections', {
      params: {
        filters: { key },
        populate: ['backgroundImage'],
      },
    });
  }

  // ============ Testimonials ============
  async getTestimonials(params?: PaginationParams): Promise<StrapiListResponse<StrapiTestimonial>> {
    return this.fetch('/testimonials', {
      params: {
        populate: ['image'],
        sort: ['createdAt:desc'],
        ...params,
      },
    });
  }

  // ============ Articles/Blog ============
  async getArticles(params?: PaginationParams): Promise<StrapiListResponse<StrapiArticle>> {
    return this.fetch('/articles', {
      params: {
        populate: ['author', 'category', 'featuredImage'],
        sort: ['publishedAt:desc'],
        ...params,
      },
    });
  }

  async getArticleBySlug(slug: string): Promise<StrapiResponse<StrapiArticle>> {
    return this.fetch('/articles', {
      params: {
        filters: { slug },
        populate: ['author', 'category', 'featuredImage'],
      },
    });
  }

  async getArticlesByCategory(category: string, params?: PaginationParams): Promise<StrapiListResponse<StrapiArticle>> {
    return this.fetch('/articles', {
      params: {
        filters: { 'category.slug': category },
        populate: ['author', 'category', 'featuredImage'],
        sort: ['publishedAt:desc'],
        ...params,
      },
    });
  }

  // ============ Resources ============
  async getResources(params?: PaginationParams): Promise<StrapiListResponse<StrapiResource>> {
    return this.fetch('/resources', {
      params: {
        populate: ['file'],
        sort: ['publishedAt:desc'],
        ...params,
      },
    });
  }

  async getResourcesByType(
    resourceType: string,
    params?: PaginationParams
  ): Promise<StrapiListResponse<StrapiResource>> {
    return this.fetch('/resources', {
      params: {
        filters: { resourceType },
        populate: ['file'],
        sort: ['publishedAt:desc'],
        ...params,
      },
    });
  }

  async getResourceBySlug(slug: string): Promise<StrapiResponse<StrapiResource>> {
    return this.fetch('/resources', {
      params: {
        filters: { slug },
        populate: ['file'],
      },
    });
  }
}

// Export singleton instance
export const strapiService = new StrapiService();

export default StrapiService;

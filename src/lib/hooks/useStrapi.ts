/**
 * Custom React Hooks for Strapi Data Fetching
 * Provides reusable hooks with caching and error handling
 */

'use client';

import { useEffect, useState, useCallback } from 'react';
import { strapiService } from '@/lib/services/strapi.service';
import {
  StrapiHeader,
  StrapiFooter,
  StrapiSolution,
  StrapiPage,
  StrapiTestimonial,
  StrapiArticle,
  StrapiResource,
  PaginationParams,
  StrapiListResponse,
  StrapiResponse,
} from '@/lib/types/strapi';

interface UseDataOptions {
  skip?: boolean;
  revalidate?: number;
  onError?: (error: Error) => void;
}

/**
 * Generic hook for fetching data from Strapi
 */
function useStrapi<T>(
  fetchFn: (params?: any) => Promise<T>,
  params?: any,
  options?: UseDataOptions
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(!options?.skip);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (options?.skip) {
      setLoading(false);
      return;
    }

    let mounted = true;
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await fetchFn(params);
        if (mounted) {
          setData(result);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          const error = err instanceof Error ? err : new Error(String(err));
          setError(error);
          options?.onError?.(error);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, [fetchFn, params, options?.skip]);

  return { data, loading, error };
}

/**
 * Fetch header/navigation data
 */
export function useHeader(options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getHeader(), []);
  const { data, loading, error } = useStrapi(fetchFn, undefined, options);
  return {
    header: data?.data,
    loading,
    error,
  };
}

/**
 * Fetch footer data
 */
export function useFooter(options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getFooter(), []);
  const { data, loading, error } = useStrapi(fetchFn, undefined, options);
  return {
    footer: data?.data,
    loading,
    error,
  };
}

/**
 * Fetch all solutions
 */
export function useSolutions(params?: PaginationParams, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getSolutions(params), [params]);
  const { data, loading, error } = useStrapi<StrapiListResponse<StrapiSolution>>(
    fetchFn,
    params,
    options
  );
  return {
    solutions: data?.data || [],
    pagination: data?.meta.pagination,
    loading,
    error,
  };
}

/**
 * Fetch solution by slug
 */
export function useSolutionBySlug(slug: string, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getSolutionBySlug(slug), [slug]);
  const { data, loading, error } = useStrapi(fetchFn, slug, options);
  return {
    solution: data?.data,
    loading,
    error,
  };
}

/**
 * Fetch solutions by persona
 */
export function useSolutionsByPersona(
  persona: string,
  params?: PaginationParams,
  options?: UseDataOptions
) {
  const fetchFn = useCallback(
    () => strapiService.getSolutionByPersona(persona),
    [persona]
  );
  const { data, loading, error } = useStrapi<StrapiListResponse<StrapiSolution>>(
    fetchFn,
    persona,
    options
  );
  return {
    solutions: data?.data || [],
    pagination: data?.meta.pagination,
    loading,
    error,
  };
}

/**
 * Fetch all pages
 */
export function usePages(params?: PaginationParams, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getPages(params), [params]);
  const { data, loading, error } = useStrapi<StrapiListResponse<StrapiPage>>(
    fetchFn,
    params,
    options
  );
  return {
    pages: data?.data || [],
    pagination: data?.meta.pagination,
    loading,
    error,
  };
}

/**
 * Fetch page by slug
 */
export function usePageBySlug(slug: string, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getPageBySlug(slug), [slug]);
  const { data, loading, error } = useStrapi(fetchFn, slug, options);
  return {
    page: data?.data,
    loading,
    error,
  };
}

/**
 * Fetch testimonials
 */
export function useTestimonials(params?: PaginationParams, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getTestimonials(params), [params]);
  const { data, loading, error } = useStrapi<StrapiListResponse<StrapiTestimonial>>(
    fetchFn,
    params,
    options
  );
  return {
    testimonials: data?.data || [],
    pagination: data?.meta.pagination,
    loading,
    error,
  };
}

/**
 * Fetch articles
 */
export function useArticles(params?: PaginationParams, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getArticles(params), [params]);
  const { data, loading, error } = useStrapi<StrapiListResponse<StrapiArticle>>(
    fetchFn,
    params,
    options
  );
  return {
    articles: data?.data || [],
    pagination: data?.meta.pagination,
    loading,
    error,
  };
}

/**
 * Fetch article by slug
 */
export function useArticleBySlug(slug: string, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getArticleBySlug(slug), [slug]);
  const { data, loading, error } = useStrapi(fetchFn, slug, options);
  return {
    article: data?.data,
    loading,
    error,
  };
}

/**
 * Fetch articles by category
 */
export function useArticlesByCategory(
  category: string,
  params?: PaginationParams,
  options?: UseDataOptions
) {
  const fetchFn = useCallback(
    () => strapiService.getArticlesByCategory(category, params),
    [category, params]
  );
  const { data, loading, error } = useStrapi<StrapiListResponse<StrapiArticle>>(
    fetchFn,
    { category, params },
    options
  );
  return {
    articles: data?.data || [],
    pagination: data?.meta.pagination,
    loading,
    error,
  };
}

/**
 * Fetch resources
 */
export function useResources(params?: PaginationParams, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getResources(params), [params]);
  const { data, loading, error } = useStrapi<StrapiListResponse<StrapiResource>>(
    fetchFn,
    params,
    options
  );
  return {
    resources: data?.data || [],
    pagination: data?.meta.pagination,
    loading,
    error,
  };
}

/**
 * Fetch resources by type
 */
export function useResourcesByType(
  resourceType: string,
  params?: PaginationParams,
  options?: UseDataOptions
) {
  const fetchFn = useCallback(
    () => strapiService.getResourcesByType(resourceType, params),
    [resourceType, params]
  );
  const { data, loading, error } = useStrapi<StrapiListResponse<StrapiResource>>(
    fetchFn,
    { resourceType, params },
    options
  );
  return {
    resources: data?.data || [],
    pagination: data?.meta.pagination,
    loading,
    error,
  };
}

/**
 * Fetch resource by slug
 */
export function useResourceBySlug(slug: string, options?: UseDataOptions) {
  const fetchFn = useCallback(() => strapiService.getResourceBySlug(slug), [slug]);
  const { data, loading, error } = useStrapi(fetchFn, slug, options);
  return {
    resource: data?.data,
    loading,
    error,
  };
}

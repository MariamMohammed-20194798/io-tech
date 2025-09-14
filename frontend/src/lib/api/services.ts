import { strapiGet } from '@/lib/strapi';

export interface ServiceMedia {
  id: number;
  url: string;
  alternativeText?: string;
  caption?: string;
}

export interface Service {
  id: number;
  title: string;
  slug: string;
  summary?: string;
  heroMedia?: ServiceMedia[];
  content?: any; // This will be the blocks content
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  locale: string;
}

export interface ServicesResponse {
  data: Service[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface ServiceResponse {
  data: Service;
  meta: {};
}

/**
 * Fetch all services with pagination
 */
export async function getServices(
  locale: string = 'en',
  page: number = 1,
  pageSize: number = 25
): Promise<Service[]> {
  try {
    const response = await strapiGet('services', {
      'pagination[page]': page,
      'pagination[pageSize]': pageSize,
      'populate[heroMedia]': true,
      locale: locale,
      sort: 'publishedAt:desc',
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching services:', error);
    throw new Error('Failed to fetch services');
  }
}

/**
 * Fetch a single service by slug
 */
export async function getServiceBySlug(
  slug: string,
  locale: string = 'en'
): Promise<Service> {
  try {
    const response = await strapiGet('services', {
      'filters[slug][$eq]': slug,
      'populate[heroMedia]': true,
      locale: locale,
    });

    if (!response.data || response.data.length === 0) {
      throw new Error('Service not found');
    }

    return response.data[0];
  } catch (error) {
    console.error('Error fetching service by slug:', error);
    throw new Error('Failed to fetch service');
  }
}

/**
 * Fetch a single service by ID
 */
export async function getServiceById(
  id: number,
  locale: string = 'en'
): Promise<Service> {
  try {
    const response = await strapiGet(`services/${id}`, {
      'populate[heroMedia]': true,
      locale: locale,
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching service by ID:', error);
    throw new Error('Failed to fetch service');
  }
}

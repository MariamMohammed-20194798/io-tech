import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getServiceBySlug } from '@/lib/api/services';
import { Metadata } from 'next';

interface ServicePageProps {
  params: {
    locale: string;
    slug: string;
  };
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  try {
    const service = await getServiceBySlug(params.slug, params.locale);

    return {
      title: service.title,
      description: service.summary || service.title,
      openGraph: {
        title: service.title,
        description: service.summary || service.title,
        images:
          service.heroMedia && service.heroMedia.length > 0
            ? [service.heroMedia[0].url]
            : [],
      },
    };
  } catch {
    return {
      title: 'Service Not Found',
    };
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const t = await getTranslations('Service');

  try {
    const service = await getServiceBySlug(params.slug, params.locale);

    return (
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          {service.heroMedia && service.heroMedia.length > 0 && (
            <div className="aspect-video mb-8 rounded-lg overflow-hidden relative">
              <Image
                src={service.heroMedia[0].url}
                alt={service.heroMedia[0].alternativeText || service.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{service.title}</h1>
            {service.summary && (
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">{service.summary}</p>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-4xl mx-auto">
          {service.content && (
            <div className="prose prose-lg max-w-none">
              {/* Render blocks content here - you might need to implement a blocks renderer */}
              <div
                dangerouslySetInnerHTML={{ __html: JSON.stringify(service.content) }}
              />
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error fetching service:', error);
    notFound();
  }
}

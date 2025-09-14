import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getServices, Service } from '@/lib/api/services';

interface ServicesPageProps {
  params: {
    locale: string;
  };
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const t = await getTranslations('Services');

  try {
    const services = await getServices(params.locale);

    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('title')}</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">{t('description')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service: Service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {service.heroMedia && service.heroMedia.length > 0 && (
                <div className="aspect-video overflow-hidden relative">
                  <Image
                    src={service.heroMedia[0].url}
                    alt={service.heroMedia[0].alternativeText || service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h2>
                {service.summary && (
                  <p className="text-gray-600 mb-4 line-clamp-3">{service.summary}</p>
                )}
                <Link
                  href={`/${params.locale}/services/${service.slug}`}
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  {t('readMore')}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error fetching services:', error);
    notFound();
  }
}

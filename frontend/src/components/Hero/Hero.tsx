'use client';
import Image from 'next/image';
import { mediaUrl } from '@/lib/media';

export default function Hero({
  service,
}: {
  service: {
    attributes: {
      title: string;
      heroMedia: {
        data: {
          attributes: {
            url: string;
            mime: string;
          };
        }[];
      };
    };
  };
  locale: 'en' | 'ar';
}) {
  if (!service || !service.attributes) return null;
  const media = service.attributes.heroMedia?.data?.[0];
  if (!media)
    return (
      <section>
        <h1>{service.attributes.title}</h1>
      </section>
    );

  const mime = media.attributes.mime as string;
  const url = mediaUrl(media.attributes.url);

  return (
    <section>
      {mime.startsWith('video/') ? (
        <video autoPlay muted loop playsInline style={{ width: '100%', height: 'auto' }}>
          <source src={url} type={mime} />
        </video>
      ) : (
        <Image src={url} alt={service.attributes.title} width={1600} height={900} />
      )}
      <h1>{service.attributes.title}</h1>
    </section>
  );
}

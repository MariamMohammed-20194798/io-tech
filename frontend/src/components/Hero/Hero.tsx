'use client';
import Image from 'next/image';
import { mediaUrl } from '@/lib/media';

interface HeroProps {
  service?: {
    attributes: {
      title: string;
      description?: string;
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
}

export default function Hero({ service, locale }: HeroProps) {
  const backgroundImage = service?.attributes?.heroMedia?.data?.[0];
  const backgroundUrl = backgroundImage
    ? mediaUrl(backgroundImage.attributes.url)
    : '/image.png.jpg';

  return (
    <section className="relative min-h-screen bg-gradient-to-r from-black/70 to-transparent">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundUrl}
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>
    </section>
  );
}

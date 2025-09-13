'use client';
import Link from 'next/link';

export default function HeaderNavigation({
  services,
  locale,
}: {
  services: {
    id: string | number;
    attributes: {
      slug: string;
      title: string;
      summary: string;
      heroMedia: {
        data: {
          attributes: {
            url: string;
          };
        };
      }[];
      content: string;
    };
  }[];
  locale: 'en' | 'ar';
}) {
  return (
    <header>
      <nav>
        <Link href={`/${locale}`}>Logo</Link>
        <div>
          <details>
            <summary>Services</summary>
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/${locale}/services/${s.attributes?.slug || 'service'}`}>
                    {s.attributes?.title || 'Service'}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
          <Link href={`/${locale}#team`}>Team</Link>
          <Link href={`/${locale}#clients`}>Clients</Link>
        </div>
      </nav>
    </header>
  );
}

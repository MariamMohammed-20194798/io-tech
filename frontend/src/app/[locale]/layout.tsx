import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Header from '@/components/Header/Header';
import '@/app/[locale]/globals.css';
type Params = { locale: string };
type Props = { children: React.ReactNode; params: Params | Promise<Params> };

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await Promise.resolve(params); // Next 15 can pass params as a Promise

  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header locale={locale as 'en' | 'ar'} />
          <main className="pt-16 md:pt-20">{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

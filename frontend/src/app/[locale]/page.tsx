import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import Team from '@/components/Team/Team';
import Testimonials from '@/components/Testimonials/Testimonials';
import Footer from '@/components/Footer/Footer';
import { strapiGet } from '@/lib/strapi';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: 'en' | 'ar' }>;
}) {
  const { locale } = await params;

  let services;
  try {
    services = await strapiGet('services', {
      locale,
      populate: { heroMedia: true }, // explicit populate
    });
  } catch (error) {
    console.error('Failed to fetch services:', error);
    services = { data: [] }; // fallback to empty array
  }

  const team = await strapiGet('team-members', {
    locale,
    populate: { photo: true },
  });

  const clients = await strapiGet('clients', {
    locale,
    populate: { avatar: true },
  });

  return (
    <>
      <Header locale={locale} />
      <Hero service={services.data?.[0]} locale={locale} />
      <Team team={team.data ?? []} />
      <Testimonials locale={locale} clients={clients.data ?? []} />
      <Footer locale={locale} />
    </>
  );
}

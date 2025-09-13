import HeaderNavigation from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import Team from '@/components/Team/Team';
import Clients from '@/components/Clients/Clients';
// import Footer from '@/components/Footer/Footer';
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
    populate: { logo: true },
  });

  return (
    <>
      <HeaderNavigation services={services.data ?? []} locale={locale} />
      <Hero service={services.data?.[0]} locale={locale} />
      <Team team={team.data ?? []} />
      <Clients clients={clients.data ?? []} />
      {/* <Footer locale={locale} /> */}
    </>
  );
}

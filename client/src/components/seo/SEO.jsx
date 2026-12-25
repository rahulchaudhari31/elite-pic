import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { getSeo, SITE } from '../../data/seo.js';

const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  description:
    'IAA-regulated UK immigration consultancy in Birmingham supporting individuals, families and employers.',
  areaServed: 'United Kingdom',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Unit 1, 1204B Stratford Road',
    addressLocality: 'Birmingham',
    postalCode: 'B28 8HN',
    addressCountry: 'GB',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
};

export default function SEO() {
  const { pathname } = useLocation();
  const seo = getSeo(pathname);
  const cleanPath = pathname.replace(/\/+$/, '');
  const canonical = `${SITE.url}${cleanPath === '' ? '' : cleanPath}`;

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en-GB" />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta
        name="robots"
        content={seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
      />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${SITE.url}${SITE.ogImage}`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={`${SITE.url}${SITE.ogImage}`} />

      <script type="application/ld+json">{JSON.stringify(organisationSchema)}</script>
    </Helmet>
  );
}

export { SITE };

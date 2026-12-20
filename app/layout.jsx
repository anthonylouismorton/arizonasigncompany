import './globals.css';
import { Inter, Oswald } from 'next/font/google';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import JsonLd from './components/JsonLd';
import { site } from './lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const oswald = Oswald({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-oswald', display: 'swap' });

const description = `${site.name} designs, builds and installs custom signs, billboards, channel letters, monument signs and LED displays. Based in ${site.city}, ${site.region} since ${site.foundedYear}, serving Arizona, Nevada and California with sign installation and crane service.`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Custom Signs, Installation & Crane Service in ${site.city}, ${site.region}`,
    template: `%s | ${site.name}`,
  },
  description,
  applicationName: site.name,
  keywords: [
    'sign company Kingman AZ',
    'custom signs Arizona',
    'business signs',
    'channel letters',
    'monument signs',
    'pylon signs',
    'billboards',
    'LED signs',
    'digital displays',
    'LED retrofit',
    'sign installation',
    'crane service Kingman',
    'Mohave County sign company',
  ],
  icons: { icon: [{ url: '/logo.svg', type: 'image/svg+xml' }, { url: '/favicon-48.png', sizes: '48x48' }], apple: '/logo-180.png' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_US',
    url: site.url,
    title: `${site.name} | Custom Signs & Crane Service`,
    description,
    images: [{ url: '/img/retail-storefront-sign.jpg', width: 1920, height: 1285, alt: `Storefront sign by ${site.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Custom Signs & Crane Service`,
    description,
    images: ['/img/retail-storefront-sign.jpg'],
  },
  alternates: { canonical: `${site.url}/` },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
  themeColor: '#0b0b0d',
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': `${site.url}/#business`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo-512.png`,
  image: `${site.url}/fiveBelowResize.jpg`,
  description,
  foundingDate: String(site.foundedYear),
  telephone: site.phone.e164,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: 'US',
  },
  areaServed: site.statesServed.map((name) => ({ '@type': 'State', name })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: site.hours.schema.days,
      opens: site.hours.schema.opens,
      closes: site.hours.schema.closes,
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Signage Products & Services',
    itemListElement: [
      'Custom Sign Fabrication',
      'Channel Letter Signs',
      'Monument & Pylon Signs',
      'Billboards',
      'LED & Digital Displays',
      'LED Lighting Retrofits',
      'Sign Installation',
      'Crane Service',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`} suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning={true}>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={localBusinessSchema} />
      </body>
    </html>
  );
}

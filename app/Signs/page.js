import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, CheckCircleIcon, LightBulbIcon, DesktopComputerIcon, PhoneIcon } from '@heroicons/react/outline';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import QuoteForm from '../components/QuoteForm';
import JsonLd from '../components/JsonLd';
import { site } from '../lib/site';

const signTypes = [
  {
    id: 'channel-letters',
    title: 'Channel Letters',
    img: '/img/channel-letter-sign-restaurant.jpg',
    alt: 'Illuminated channel letter sign on a restaurant',
    text: 'Dimensional, individually lit letters and logos. Front-lit, back-lit (halo) or both. This is the go-to for storefronts that want to stand out after dark.',
  },
  {
    id: 'pylon',
    title: 'Monument, Pylon & Pole Signs',
    img: '/img/pole-sign-crane-install.jpg',
    alt: 'Tall pole sign being installed with a crane',
    text: 'Ground-mounted monument signs for centers, offices and churches, plus tall pylon and pole signs that catch drivers from the highway. Any of them can include an LED message center.',
  },
  {
    id: 'neon',
    title: 'Neon & Specialty Signs',
    img: '/img/neon-sign-storefront-awning.jpg',
    alt: 'Red neon lettering glowing on a storefront awning',
    text: 'Classic neon, LED neon-look and one-of-a-kind specialty signs with real character, in the tradition of Route 66.',
  },
  {
    id: 'billboards',
    title: 'Billboards',
    img: '/img/highway-billboard.jpg',
    alt: 'Billboard near a highway overpass',
    text: 'Static and digital billboard structures, faces and lighting, from fabrication to installation and upgrades.',
  },
  {
    id: 'cabinet',
    title: 'Cabinet & Lightbox Signs',
    img: '/img/retail-storefront-sign.jpg',
    alt: 'Retail storefront sign',
    text: 'Durable illuminated cabinets with replaceable faces. They’re a cost-effective choice for retail, restaurants and multi-tenant centers.',
  },
  {
    id: 'decals',
    title: 'Decals & Window Graphics',
    img: '/img/led-open-sign-window.jpg',
    alt: 'Illuminated open sign in a storefront window',
    text: 'Vinyl lettering, window graphics, vehicle decals and hours signage. They’re quick, affordable ways to brand your space.',
  },
];

const ledBenefits = [
  'Significantly lower energy use than fluorescent or neon',
  'Brighter, more even illumination',
  'Longer lifespan with far fewer service calls',
  'Keep your existing cabinet. We upgrade the guts.',
];

const digitalBenefits = [
  'Change your message instantly, no ladder required',
  'Promote specials, events and seasonal offers',
  'Full-color video displays or monochrome message centers',
  'Integrated into new or existing pylon & monument signs',
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Custom Sign Fabrication',
  provider: { '@id': `${site.url}/#business` },
  areaServed: site.statesServed,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Sign Types',
    itemListElement: signTypes.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title } })),
  },
};

export default function Signs() {
  return (
    <>
      <PageHero
        crumb="Signs"
        eyebrow="Custom Sign Fabrication"
        title="Custom signs built to be"
        highlight="seen."
        description="Channel letters, monument and pylon signs, billboards, LED displays and more. Designed for your brand and built to last in the desert sun."
        image="/img/custom-neon-script-sign.jpg"
        imageAlt="Close-up of a custom white neon script sign on a red wall"
      >
        <Link href="#quote" className="btn-primary">
          Get a Free Quote <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a href={site.phone.href} className="btn-ghost">
          <PhoneIcon className="h-4 w-4" aria-hidden="true" />
          {site.phone.display}
        </a>
      </PageHero>

      {/* INTRO */}
      <section className="py-24 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="End-to-end" title="One shop from sketch to skyline" />
          <Reveal className="space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            <p>
              At {site.name}, we offer end-to-end solutions for businesses of all sizes. We design, fabricate and install
              signs that leave a lasting impression, whether it&apos;s a single storefront or a multinational brand.
            </p>
            <p>
              Every client gets the same attention: clear communication, quality materials and craftsmanship we&apos;ve been
              refining since {site.foundedYear}.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SIGN TYPES */}
      <section className="pb-24 md:pb-32" aria-labelledby="types">
        <div className="container-x">
          <h2 id="types" className="sr-only">
            Types of signs we build
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {signTypes.map((s, i) => (
              <Reveal as="article" id={s.id} key={s.id} delay={(i % 3) * 80} className="card group overflow-hidden transition hover:border-brand/40">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl uppercase text-ink dark:text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL */}
      <section id="digital" className="dark bg-ink py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/10">
            <Image
              src="/img/led-display-pylon-install.jpg"
              alt="Arizona Sign Company crew installing an LED message center on a pylon sign"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div>
            <p className="eyebrow">
              <DesktopComputerIcon className="h-4 w-4" aria-hidden="true" /> Digital Displays
            </p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl">
              Messages that <span className="neon-text">move</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              We collaborate with a range of digital display providers and combine their technology with our design and
              installation expertise. The result: eye-catching LED message centers, digital billboards and indoor
              displays tailored to your brand and your audience.
            </p>
            <ul className="mt-8 space-y-3">
              {digitalBenefits.map((b) => (
                <li key={b} className="flex gap-3 text-zinc-800 dark:text-zinc-200">
                  <CheckCircleIcon className="h-6 w-6 flex-none text-brand-700 dark:text-brand" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* LED */}
      <section id="led" className="py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="lg:order-2">
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/10">
              <Image src="/img/neon-open-sign.jpg" alt="Bright neon open sign glowing in a window at dusk" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </Reveal>
          </div>
          <div className="lg:order-1">
            <p className="eyebrow">
              <LightBulbIcon className="h-4 w-4" aria-hidden="true" /> LED Lighting & Retrofits
            </p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl">
              Brighter signs, <span className="neon-text">lower bills</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              LED retrofitting brings new life to existing signs. We swap out aging fluorescent tubes and neon for efficient
              LED modules. That significantly lowers energy and maintenance costs, extends the life of your sign, and makes
              it pop day and night.
            </p>
            <ul className="mt-8 space-y-3">
              {ledBenefits.map((b) => (
                <li key={b} className="flex gap-3 text-zinc-800 dark:text-zinc-200">
                  <CheckCircleIcon className="h-6 w-6 flex-none text-brand-700 dark:text-brand" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FABRICATION STRIP */}
      <section className="dark relative isolate overflow-hidden bg-ink py-24">
        <Image src="/img/sign-fabrication-welding.jpg" alt="Sign fabricator welding a steel frame in the shop" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/80" />
        <div className="container-x grid gap-8 text-center sm:grid-cols-3">
          {[
            { k: 'Design', v: 'Concepts and drawings that fit your brand' },
            { k: 'Fabricate', v: 'Built in our shop with commercial-grade materials' },
            { k: 'Install', v: 'Our own crane & bucket trucks' },
          ].map((s, i) => (
            <Reveal key={s.k} delay={i * 100}>
              <p className="font-display text-4xl font-bold uppercase text-brand md:text-5xl">{s.k}</p>
              <p className="mt-2 text-zinc-700 dark:text-zinc-300">{s.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section id="quote" className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="Free quote" title="Let's bring your sign to life">
              Tell us a bit about your project and one of our sales representatives will contact you. Have a logo, photo of
              your building or a sketch? Attach it.
            </SectionHeading>
            <Reveal className="mt-8 space-y-2 text-zinc-600 dark:text-zinc-400">
              <p>Prefer to talk?</p>
              <a href={site.phone.href} className="font-display text-3xl text-ink hover:text-brand-700 dark:text-white dark:hover:text-brand">
                {site.phone.display}
              </a>
              <p className="text-sm">
                {site.hours.days}, {site.hours.time}
              </p>
            </Reveal>
          </div>
          <Reveal>
            <QuoteForm
              endpoint="/api/signs"
              allowFile
              submitLabel="Request My Quote"
              fields={[
                { name: 'name', label: 'Name', autoComplete: 'name' },
                { name: 'phoneNumber', label: 'Phone', type: 'tel', autoComplete: 'tel' },
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', full: true },
                {
                  name: 'description',
                  label: 'Project details',
                  textarea: true,
                  placeholder: 'What kind of sign? Where will it go? Any size, timeline or budget in mind?',
                },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <JsonLd data={serviceSchema} />
    </>
  );
}

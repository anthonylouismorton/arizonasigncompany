import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRightIcon,
  PhoneIcon,
  PencilAltIcon,
  CogIcon,
  TruckIcon,
  ChatAltIcon,
  BadgeCheckIcon,
  UserGroupIcon,
  GlobeIcon,
  LightningBoltIcon,
} from '@heroicons/react/outline';
import Reveal from './components/Reveal';
import SectionHeading from './components/SectionHeading';
import CtaBand from './components/CtaBand';
import Faq from './components/Faq';
import { site, yearsInBusiness } from './lib/site';

const services = [
  {
    title: 'Custom Signs & Channel Letters',
    text: 'Illuminated channel letters, cabinet signs and building signage that make your storefront visible day and night.',
    href: '/Signs',
    img: '/img/channel-letter-sign-restaurant.jpg',
    alt: 'Illuminated channel letter sign on a restaurant at dusk',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    title: 'Billboards',
    text: 'Static and digital billboard structures built to last.',
    href: '/Signs#billboards',
    img: '/img/highway-billboard.jpg',
    alt: 'Highway billboard structure',
  },
  {
    title: 'LED & Digital Displays',
    text: 'Bright, programmable message centers and video displays.',
    href: '/Signs#digital',
    img: '/img/led-display-pylon-install.jpg',
    alt: 'Crew installing an LED message center on a pylon sign',
  },
  {
    title: 'Neon & LED Lighting',
    text: 'Energy-saving LED retrofits that bring tired signs back to life.',
    href: '/Signs#led',
    img: '/img/neon-open-sign.jpg',
    alt: 'Glowing neon open sign in a shop window',
  },
  {
    title: 'Sign Installation',
    text: 'We install our signs and signs from other companies nationwide.',
    href: '/Installation',
    img: '/img/pole-sign-crane-install.jpg',
    alt: 'Crane setting a pole sign cabinet into place',
  },
  {
    title: 'Crane Service',
    text: 'Safe, certified lifts for signs, HVAC, construction and more.',
    href: '/CraneService',
    img: '/img/crane-lift-hvac-roof.jpg',
    alt: 'Crane lifting an HVAC unit onto a roof',
    span: 'md:col-span-4',
  },
];

const steps = [
  { icon: ChatAltIcon, title: 'Consult', text: 'Tell us about your business, location and goals. We’ll visit the site if needed and talk through options and budget.' },
  { icon: PencilAltIcon, title: 'Design', text: 'We create a sign concept that fits your brand, your building and local sign codes, and refine it with you.' },
  { icon: CogIcon, title: 'Build', text: 'Our shop fabricates your sign with commercial-grade materials, finishes and efficient LED lighting.' },
  { icon: TruckIcon, title: 'Install', text: 'Our own crane and bucket trucks set it safely and on schedule.' },
];

const gallery = [
  { src: '/img/retail-storefront-sign.jpg', alt: 'Five Below storefront channel letter sign', label: 'Retail storefront', cls: 'md:col-span-2' },
  { src: '/img/restaurant-building-signs.jpg', alt: 'Dairy Queen restaurant building signs', label: 'Restaurant signage' },
  { src: '/img/led-display-pylon-install.jpg', alt: 'Arizona Sign Company crew installing a digital display', label: 'LED display install' },
  { src: '/img/pole-sign-crane-install.jpg', alt: 'Pole sign cabinet installation with crane', label: 'Pole sign' },
  { src: '/img/channel-letter-sign-restaurant.jpg', alt: 'Culver’s illuminated building sign at night', label: 'Illuminated letters' },
];

const industries = [
  'Retail & shopping centers',
  'Restaurants & fast food',
  'Hotels & hospitality',
  'Auto & truck services',
  'Healthcare & offices',
  'Churches & schools',
  'Cities & municipalities',
  'National brands & sign companies',
];

const faqs = [
  {
    q: 'What areas does Arizona Sign Company serve?',
    a: `We’re based in ${site.city}, Arizona and serve businesses throughout Arizona, Nevada and California, including Mohave County and the surrounding tri-state area. We also handle installations for sign companies nationwide.`,
  },
  {
    q: 'Do you design the sign, or do I need artwork?',
    a: 'Either works. If you have a logo or artwork, send it along with your request. If you’re starting from scratch, we’ll work with you on a design that fits your brand and your building.',
  },
  {
    q: 'Can you install a sign that another company built?',
    a: 'Yes. Installation for other sign companies and national brands is a big part of what we do. Send us your plans and we’ll give you a competitive installation quote.',
  },
  {
    q: 'Can you convert my old sign to LED?',
    a: 'Yes. LED retrofits replace fluorescent or neon lighting with efficient LEDs. Most signs end up brighter and cost less to run and maintain, and you keep your existing cabinet.',
  },
  {
    q: 'Do you offer crane service for jobs that aren’t signs?',
    a: 'Absolutely. Our certified operators handle lifts for construction, HVAC units, landscaping, machinery moving and more. Request a date and time on our Crane Service page.',
  },
  {
    q: 'How do I get a quote?',
    a: `Fill out the quote form on our Signs page, or call us at ${site.phone.display}, ${site.hours.days} ${site.hours.time}. Quotes are free.`,
  },
];

const marqueeItems = ['Channel Letters', 'Monument Signs', 'Pylon Signs', 'Billboards', 'LED Displays', 'Neon & LED', 'Installation', 'Crane Service'];

export default function Home() {
  const years = yearsInBusiness();

  return (
    <>
      {/* HERO */}
      <section className="dark relative isolate flex min-h-[min(100vh,1000px)] bg-ink items-center overflow-hidden">
        <Image
          src="/img/red-neon-sign-night.jpg"
          alt="Glowing red neon sign against the night sky"
          fill
          priority
          sizes="100vw"
          className="-z-20 animate-slow-zoom object-cover object-[60%_12%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-transparent" />
        <div className="grid-bg absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_right,black,transparent_70%)]" />

        <div className="container-x pb-24 pt-32">
          <p className="eyebrow">
            {site.city}, {site.region} · Since {site.foundedYear}
          </p>
          <h1 className="h-display mt-6 text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem]">
            Visibility
            <br />
            starts <span className="neon-text">here.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 md:text-xl">
            Custom signs, billboards and LED displays, designed, built and installed by one team. Crane service included.
            Serving Arizona, Nevada and California for over {Math.floor(years / 10) * 10} years.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/Signs#quote" className="btn-primary">
              Get a Free Quote
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={site.phone.href} className="btn-ghost">
              <PhoneIcon className="h-4 w-4" aria-hidden="true" />
              {site.phone.display}
            </a>
          </div>

          <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-black/[0.08] dark:border-white/10 pt-8">
            {[
              { k: `${years}+`, v: 'Years in business' },
              { k: '3', v: 'States served' },
              { k: '1', v: 'Team, design to install' },
            ].map((s) => (
              <div key={s.v}>
                <dt className="sr-only">{s.v}</dt>
                <dd className="font-display text-4xl font-bold text-ink dark:text-white md:text-5xl">{s.k}</dd>
                <dd className="mt-1 text-xs uppercase tracking-widest text-zinc-600 dark:text-zinc-400 md:text-sm">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="relative overflow-hidden border-y border-black/[0.08] dark:border-white/10 bg-brand py-4 text-ink" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl font-semibold uppercase tracking-wide md:text-3xl">
          {[...marqueeItems, ...marqueeItems].map((m, i) => (
            <span key={i} className="flex items-center gap-10">
              {m}
              <span className="text-ink/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section className="py-24 md:py-32" aria-labelledby="services-title">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="What we do" title={<>Signs that work as hard <span className="neon-text">as you do</span></>}>
              From one storefront to a nationwide rollout, we handle every step: design, fabrication,
              installation and heavy lifting.
            </SectionHeading>
            <Link href="/Signs" className="btn-ghost flex-none">
              All sign types <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 grid auto-rows-[260px] gap-5 md:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 70} className={s.span || ''}>
                <Link
                  href={s.href}
                  className="dark group relative block h-full overflow-hidden rounded-2xl bg-ink-800 shadow-lg shadow-black/10"
                >
                  <Image
                    src={s.img}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition group-hover:via-black/40" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl font-semibold uppercase text-ink dark:text-white md:text-3xl">{s.title}</h3>
                    <p className="mt-2 max-w-md text-sm text-zinc-700 dark:text-zinc-300">{s.text}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand opacity-0 transition group-hover:opacity-100">
                      Learn more <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="relative overflow-hidden bg-white py-24 md:py-32">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/10">
              <Image
                src="/img/led-display-pylon-install.jpg"
                alt="Arizona Sign Company crane and bucket trucks installing a pylon sign"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="dark card absolute -bottom-8 -right-4 !bg-ink max-w-[16rem] p-6 shadow-glow sm:right-8">
              <p className="font-display text-5xl font-bold text-brand">{site.foundedYear}</p>
              <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">The year we opened our doors. We&apos;re still at it.</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading eyebrow="Why Arizona Sign Company" title="Craftsmanship with eight decades behind it" />
            <Reveal className="mt-6 space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              <p>
                Since {site.foundedYear}, businesses across the Southwest have trusted us to put their name in lights. Local
                shops and multinational brands get the same treatment: honest advice, solid workmanship and a sign that
                looks as good years from now as it does on day one.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {[
                { icon: BadgeCheckIcon, t: 'End-to-end service', d: 'Design, fabrication and installation under one roof.' },
                { icon: TruckIcon, t: 'Our own equipment', d: 'Crane and bucket trucks mean fewer subcontractors and tighter schedules.' },
                { icon: LightningBoltIcon, t: 'Energy-efficient LED', d: 'Brighter signs with lower power and maintenance costs.' },
                { icon: GlobeIcon, t: 'Local roots, national reach', d: 'Based in Kingman, installing for brands nationwide.' },
              ].map((f, i) => (
                <Reveal key={f.t} delay={i * 80} as="li" className="flex gap-4">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-brand text-ink shadow-sm dark:bg-brand/10 dark:text-brand dark:ring-1 dark:ring-brand/30">
                    <f.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink dark:text-white">{f.t}</h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{f.d}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 md:py-32" aria-labelledby="process-title">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="From idea to installed in four steps" center />
          <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent lg:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 100} className="card relative p-8 transition hover:-translate-y-1 hover:border-brand/40">
                <div className="flex items-center justify-between">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink text-brand ring-1 ring-brand/40">
                    <s.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="font-display text-6xl font-bold text-ink/10 dark:text-white/10">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl uppercase text-ink dark:text-white">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-white py-24 md:py-32" aria-labelledby="work-title">
        <div className="container-x">
          <SectionHeading eyebrow="Our work" title="Recent projects">
            A few signs we&apos;ve built and installed for businesses across the region.
          </SectionHeading>
          <div className="mt-14 grid auto-rows-[280px] gap-5 md:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal key={g.src} delay={i * 60} className={`group relative overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/10 ${g.cls || ''}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80" />
                <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand backdrop-blur">
                  {g.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ROUTE 66 HERITAGE */}
      <section className="dark relative overflow-hidden bg-ink py-24 md:py-32">
        <div className="pointer-events-none absolute -right-40 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Heart of Route 66</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl md:text-6xl">
              Born where signs became <span className="neon-text">legends</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
              Kingman sits on the longest remaining stretch of historic Route 66, a road famous for its glowing roadside signs.
              We&apos;ve been part of that story since {site.foundedYear}. Today we pair that classic craftsmanship with modern
              LED, digital and structural engineering.
            </p>
          </Reveal>
          <Reveal delay={120} className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/10 shadow-2xl">
            <Image
              src="/img/route-66-motel-sign.jpg"
              alt="Classic Historic Route 66 motel sign"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Who we serve" title="Small shops to national brands">
            Whether you run one local storefront or manage hundreds of locations, you get the same commitment to quality, safety
            and getting the job done right.
          </SectionHeading>
          <Reveal>
            <ul className="grid gap-3 sm:grid-cols-2">
              {industries.map((ind) => (
                <li key={ind} className="card flex items-center gap-3 px-5 py-4 text-zinc-800 dark:text-zinc-200 transition hover:border-brand/40">
                  <UserGroupIcon className="h-5 w-5 flex-none text-brand-700" aria-hidden="true" />
                  {ind}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 md:py-32" aria-labelledby="faq-title">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading eyebrow="FAQ" title={<>Questions? We&apos;ve got <span className="neon-text">answers</span></>}>
            Don&apos;t see yours? Call{' '}
            <a href={site.phone.href} className="font-semibold text-brand-800 underline decoration-brand decoration-2 underline-offset-4 hover:text-ink dark:text-brand dark:no-underline dark:hover:underline">
              {site.phone.display}
            </a>
            .
          </SectionHeading>
          <Reveal>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

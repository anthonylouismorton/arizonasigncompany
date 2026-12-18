import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, ShieldCheckIcon, TruckIcon, GlobeIcon, ClipboardListIcon, PhoneIcon } from '@heroicons/react/outline';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import QuoteForm from '../components/QuoteForm';
import CtaBand from '../components/CtaBand';
import JsonLd from '../components/JsonLd';
import { site } from '../lib/site';

const features = [
  { icon: TruckIcon, t: 'Our own equipment', d: 'Cranes and bucket trucks operated by our own crews, not rented, not subcontracted.' },
  { icon: ShieldCheckIcon, t: 'Safety first', d: 'Strict safety protocols on every job site to protect your property, the public and our team.' },
  { icon: ClipboardListIcon, t: 'Plans to finish', d: 'Send your drawings and we handle logistics, scheduling and a clean, precise install.' },
  { icon: GlobeIcon, t: 'Nationwide partner', d: 'Sign companies and national brands across the country rely on us for installs.' },
];

const installTypes = [
  'Channel letters & wall signs',
  'Pylon, pole & monument signs',
  'LED message centers & digital displays',
  'Billboard faces & structures',
  'Sign face & cabinet replacements',
  'Rebrands & multi-location rollouts',
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Sign Installation',
  provider: { '@id': `${site.url}/#business` },
  areaServed: site.statesServed,
  description: 'Professional installation of new and existing signs, including signs fabricated by other sign companies.',
};

export default function Installation() {
  return (
    <>
      <PageHero
        crumb="Installation"
        eyebrow="Sign Installation"
        title="Installed right."
        highlight="The first time."
        description="Professional installation for the signs we build and for signs built by other companies, across Arizona, Nevada, California and nationwide."
        image="/img/led-display-pylon-install.jpg"
        imageAlt="Arizona Sign Company crane and bucket truck installing a digital pylon sign"
      >
        <Link href="#install-quote" className="btn-primary">
          Request an Install Quote <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a href={site.phone.href} className="btn-ghost">
          <PhoneIcon className="h-4 w-4" aria-hidden="true" />
          {site.phone.display}
        </a>
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="container-x grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Trusted crews" title="Local expertise, national reach" />
            <Reveal className="mt-6 space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              <p>
                At {site.name}, installation is where craftsmanship meets the skyline. Our experienced crews set signs
                safely, precisely and on schedule, whether we built the sign or not.
              </p>
              <p>
                Beyond our local clients, we&apos;ve become a trusted installation partner for companies across the nation.
                From coordinating logistics to precise installation, we deliver outstanding results and bring brands to
                life wherever they need to be.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={f.t} delay={i * 80} className="card p-6 transition hover:border-brand/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-ink shadow-sm dark:bg-brand/10 dark:text-brand dark:ring-1 dark:ring-brand/30">
                  <f.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl uppercase text-ink dark:text-white">{f.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{f.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.08] dark:border-white/10 bg-white dark:bg-ink-800 py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/10">
            <Image src="/img/pole-sign-crane-install.jpg" alt="Crane lifting a pole sign cabinet into place" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="What we install" title="If it's a sign, we can hang it" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {installTypes.map((t, i) => (
                <Reveal as="li" key={t} delay={i * 50} className="flex items-center gap-3 rounded-xl border border-black/[0.08] dark:border-white/10 bg-paper dark:bg-ink px-4 py-3 text-zinc-800 dark:text-zinc-200">
                  <span className="h-2 w-2 flex-none rounded-full bg-brand shadow-[0_0_10px_rgba(255,182,18,.9)]" />
                  {t}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="install-quote" className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Installation quote" title="Have a sign that needs a home?">
            Submit your plans along with your contact information, and we&apos;ll provide a competitive installation quote.
          </SectionHeading>
          <Reveal>
            <QuoteForm
              endpoint="/api/installation"
              allowFile
              submitLabel="Get My Install Quote"
              fields={[
                { name: 'name', label: 'Name', autoComplete: 'name' },
                { name: 'phoneNumber', label: 'Phone', type: 'tel', autoComplete: 'tel' },
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', full: true },
                {
                  name: 'description',
                  label: 'Project details',
                  textarea: true,
                  placeholder: 'Sign type and size, install location, target date, and anything else we should know.',
                },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <CtaBand title="Need the sign built too?" text="We design and fabricate custom signs from scratch. Get a quote for the whole project." />
      <JsonLd data={schema} />
    </>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, ShieldCheckIcon, OfficeBuildingIcon, CogIcon, PhoneIcon, SparklesIcon, TemplateIcon } from '@heroicons/react/outline';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import QuoteForm from '../components/QuoteForm';
import JsonLd from '../components/JsonLd';
import { site } from '../lib/site';

const uses = [
  { icon: TemplateIcon, t: 'Sign Installation', d: 'Setting cabinets, pylons, letters and billboard components.' },
  { icon: OfficeBuildingIcon, t: 'Construction', d: 'Lifting materials, trusses, steel and equipment on job sites.' },
  { icon: CogIcon, t: 'HVAC', d: 'Placing rooftop units, condensers and mechanical equipment.' },
  { icon: SparklesIcon, t: 'Landscaping', d: 'Moving large trees, boulders and hardscape features.' },
  { icon: ShieldCheckIcon, t: 'Machinery Moving', d: 'Careful lifts for heavy machinery and industrial equipment.' },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Crane Service',
  provider: { '@id': `${site.url}/#business` },
  areaServed: { '@type': 'City', name: `${site.city}, ${site.regionName}` },
  description: 'Crane lifts for sign installation, construction, HVAC, landscaping and machinery moving.',
};

export default function CraneService() {
  return (
    <>
      <PageHero
        crumb="Crane Service"
        eyebrow={`Crane Service · ${site.city}, ${site.region}`}
        title="Need a"
        highlight="lift?"
        description="Reliable crane service with skilled, certified operators for sign installation, construction, HVAC, landscaping, machinery moving and more."
        image="/img/crane-lift-hvac-roof.jpg"
        imageAlt="Crane lifting an HVAC unit onto a tile roof"
      >
        <Link href="#schedule" className="btn-primary">
          Schedule a Lift <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a href={site.phone.href} className="btn-ghost">
          <PhoneIcon className="h-4 w-4" aria-hidden="true" />
          {site.phone.display}
        </a>
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Built for any job" title="Lifts for every industry">
            Our crane service isn&apos;t just for signs. Whatever needs to go up, come down or move across a site, our
            operators handle it with precision.
          </SectionHeading>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {uses.map((u, i) => (
              <Reveal key={u.t} delay={i * 70} className="card group p-6 transition hover:-translate-y-1 hover:border-brand/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-ink shadow-sm dark:bg-brand/10 dark:text-brand dark:ring-1 dark:ring-brand/30 transition group-hover:bg-brand group-hover:text-ink">
                  <u.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl uppercase text-ink dark:text-white">{u.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{u.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.08] dark:border-white/10 bg-white dark:bg-ink-800 py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Safety first" title="Safety is never optional" />
            <Reveal className="mt-6 space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              <p>
                Safety is paramount on every lift. We follow stringent safety protocols and make sure every precaution is in
                place to protect our crew, your property and the surrounding area.
              </p>
              <p>
                With {site.name}&apos;s crane service, you can count on your project being handled with expert care, on time
                and without surprises.
              </p>
            </Reveal>
          </div>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/10">
            <Image src="/img/crane-truck-job-site.jpg" alt="Arizona Sign Company crane truck on a job site" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section id="schedule" className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Schedule" title="Book your crane service">
            Fill out the form and one of our crane service schedulers will promptly get in touch to confirm details and
            availability.
          </SectionHeading>
          <Reveal>
            <QuoteForm
              endpoint="/api/craneService"
              submitLabel="Request a Lift"
              fields={[
                { name: 'name', label: 'Name', autoComplete: 'name' },
                { name: 'phoneNumber', label: 'Phone', type: 'tel', autoComplete: 'tel' },
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
                { name: 'dateAndTime', label: 'Requested date / time', placeholder: 'e.g. Tue Mar 3, morning' },
                {
                  name: 'description',
                  label: 'Lift details',
                  textarea: true,
                  placeholder: 'What are we lifting (approx. weight/size), where is the job, and how long do you expect it to take?',
                },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <JsonLd data={schema} />
    </>
  );
}

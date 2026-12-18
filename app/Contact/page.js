import { PhoneIcon, MailIcon, ClockIcon, LocationMarkerIcon } from '@heroicons/react/outline';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import QuoteForm from '../components/QuoteForm';
import { site } from '../lib/site';

const cards = [
  { icon: PhoneIcon, t: 'Call us', v: site.phone.display, href: site.phone.href },
  { icon: MailIcon, t: 'Email', v: site.email, href: `mailto:${site.email}` },
  { icon: ClockIcon, t: 'Hours', v: `${site.hours.days}, ${site.hours.time}`, sub: site.hours.note },
  { icon: LocationMarkerIcon, t: 'Based in', v: `${site.city}, ${site.regionName}`, sub: `Serving ${site.statesServed.join(', ')}` },
];

export default function Contact() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get in touch"
        title="Let's talk"
        highlight="signs."
        description="Questions, quotes or scheduling: reach out and a real person from our team will get back to you."
        image="/img/neon-open-sign-diner.jpg"
        imageAlt="Neon open sign glowing in a diner window at night"
      />

      <section className="relative -mt-12 pb-8">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => {
            const Inner = (
              <>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-ink shadow-sm dark:bg-brand/10 dark:text-brand dark:ring-1 dark:ring-brand/30">
                  <c.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs uppercase tracking-widest text-zinc-500">{c.t}</p>
                <p className="mt-1 break-words font-semibold text-ink dark:text-white">{c.v}</p>
                {c.sub && <p className="mt-1 text-sm text-zinc-500">{c.sub}</p>}
              </>
            );
            return (
              <Reveal key={c.t} delay={i * 70}>
                {c.href ? (
                  <a href={c.href} className="card block h-full p-6 transition hover:-translate-y-1 hover:border-brand/50 hover:shadow-glow">
                    {Inner}
                  </a>
                ) : (
                  <div className="card h-full p-6">{Inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="relative py-24 md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Send a message" title="How can we help?">
            Use this form for general questions. Looking for pricing? Our{' '}
            <a href="/Signs#quote" className="font-semibold text-brand-800 underline decoration-brand decoration-2 underline-offset-4 hover:text-ink dark:text-brand dark:no-underline dark:hover:underline">
              sign quote form
            </a>{' '}
            lets you attach artwork and photos.
          </SectionHeading>
          <Reveal>
            <QuoteForm
              endpoint="/api/contact"
              submitLabel="Send Message"
              fields={[
                { name: 'name', label: 'Name', autoComplete: 'name' },
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
                { name: 'subject', label: 'Subject', full: true },
                { name: 'message', label: 'Message', textarea: true },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}

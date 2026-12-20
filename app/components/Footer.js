import Link from 'next/link';
import { PhoneIcon, MailIcon, ClockIcon, LocationMarkerIcon } from '@heroicons/react/outline';
import { site, navLinks } from '../lib/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="dark relative overflow-hidden bg-black">
      <div className="stripe h-2" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt={`${site.name} logo`} width={48} height={48} className="h-12 w-12 rounded-lg" />
            <p className="font-display text-xl font-semibold uppercase leading-tight text-white">
              Arizona Sign
              <br />
              Company
            </p>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-zinc-400">
            Custom signs, sign installation and crane service from {site.city}, {site.region}. Building signs for
            businesses across the Southwest since {site.foundedYear}.
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-[0.2em] text-brand">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link href="/" className="text-zinc-300 transition hover:text-brand">
                Home
              </Link>
            </li>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-zinc-300 transition hover:text-brand">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/Signs#quote" className="text-zinc-300 transition hover:text-brand">
                Request a Free Quote
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-[0.2em] text-brand">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <PhoneIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
              <a href={site.phone.href} className="text-zinc-300 transition hover:text-brand">
                {site.phone.display}
              </a>
            </li>
            <li className="flex gap-3">
              <MailIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all text-zinc-300 transition hover:text-brand">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <LocationMarkerIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
              <span className="text-zinc-300">
                {site.city}, {site.regionName}
                <br />
                <span className="text-zinc-500">Serving {site.statesServed.join(', ')}</span>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-[0.2em] text-brand">Hours</h2>
          <div className="mt-5 flex gap-3 text-sm">
            <ClockIcon className="h-5 w-5 flex-none text-brand" aria-hidden="true" />
            <p className="text-zinc-300">
              {site.hours.days}
              <br />
              {site.hours.time}
              <br />
              <span className="text-zinc-500">{site.hours.note}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Custom Signs · Billboards · LED Displays · Installation · Crane Service</p>
        </div>
      </div>
    </footer>
  );
}

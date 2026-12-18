import Image from 'next/image';
import Link from 'next/link';
import { PhoneIcon, ArrowRightIcon } from '@heroicons/react/outline';
import { site } from '../lib/site';
import Reveal from './Reveal';

export default function CtaBand({
  title = 'Ready to get noticed?',
  text = 'Tell us about your project. We’ll get back to you with ideas and a free, no-obligation quote.',
  href = '/Signs#quote',
  label = 'Get a Free Quote',
}) {
  return (
    <section className="dark relative isolate overflow-hidden bg-ink py-24 md:py-32">
      <Image
        src="/img/do-something-great-neon-sign.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      <Reveal className="container-x text-center">
        <h2 className="h-display mx-auto max-w-4xl text-5xl sm:text-6xl md:text-7xl">
          {title.split(' ').slice(0, -1).join(' ')} <span className="neon-text">{title.split(' ').slice(-1)}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">{text}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href={href} className="btn-primary">
            {label}
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a href={site.phone.href} className="btn-ghost">
            <PhoneIcon className="h-4 w-4" aria-hidden="true" />
            {site.phone.display}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

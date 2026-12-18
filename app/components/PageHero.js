import Image from 'next/image';
import Link from 'next/link';

// Full-bleed hero used at the top of each inner page.
export default function PageHero({ eyebrow, title, highlight, description, image, imageAlt, children, crumb }) {
  return (
    <section className="dark relative isolate flex min-h-[min(70vh,760px)] items-end overflow-hidden pb-16 pt-32 md:min-h-[min(78vh,820px)] md:pb-24">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 animate-slow-zoom object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />

      <div className="container-x">
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-zinc-400">
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <span className="mx-2 text-zinc-600">/</span>
            <span className="text-zinc-200">{crumb}</span>
          </nav>
        )}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h-display mt-4 max-w-4xl text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
          {title} {highlight && <span className="neon-text">{highlight}</span>}
        </h1>
        {description && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300 md:text-xl">{description}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}

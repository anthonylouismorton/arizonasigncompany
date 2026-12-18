import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, children, center = false, as: H = 'h2' }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <H className="h-display mt-4 text-4xl sm:text-5xl md:text-6xl">{title}</H>
      {children && <div className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{children}</div>}
    </Reveal>
  );
}

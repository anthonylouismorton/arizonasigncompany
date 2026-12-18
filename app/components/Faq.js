import { ChevronDownIcon } from '@heroicons/react/outline';
import JsonLd from './JsonLd';

// Accessible FAQ list + FAQPage structured data for rich results.
export default function Faq({ items }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };

  return (
    <div className="divide-y divide-black/[0.08] dark:divide-white/10 rounded-2xl border border-black/[0.08] dark:border-white/10 bg-white dark:bg-ink-800/60">
      {items.map((i) => (
        <details key={i.q} className="group p-6">
          <summary className="flex cursor-pointer items-center justify-between gap-6 text-left">
            <h3 className="text-lg font-semibold text-ink dark:text-white">{i.q}</h3>
            <ChevronDownIcon
              className="h-5 w-5 flex-none text-brand-700 dark:text-brand transition-transform duration-300 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{i.a}</p>
        </details>
      ))}
      <JsonLd data={schema} />
    </div>
  );
}

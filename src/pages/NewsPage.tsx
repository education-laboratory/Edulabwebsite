import { getPageContent, parseNewsEntries } from '../lib/content';
import { PageHeader } from '../components/PageHeader';
import { MarkdownProse } from '../components/MarkdownProse';

export function NewsPage() {
  const { meta, body } = getPageContent('news');
  const entries = parseNewsItemsSafe(body);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle} />

      <div className="mt-10 divide-y divide-[#E5DFD3]">
        {entries.map((entry) => (
          <article key={entry.title} className="py-8 first:pt-2">
            {entry.meta && (
              <p className="mb-2 text-xs font-medium tracking-wider text-[#14532D] tabular-nums uppercase">
                {entry.meta}
              </p>
            )}
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917]">
              {entry.title}
            </h2>
            <div className="mt-4">
              <MarkdownProse content={entry.body} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function parseNewsItemsSafe(body: string) {
  return parseNewsEntries(body);
}

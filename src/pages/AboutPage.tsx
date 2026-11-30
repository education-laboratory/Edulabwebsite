import { getPageContent } from '../lib/content';
import { PageHeader } from '../components/PageHeader';
import { MarkdownProse } from '../components/MarkdownProse';

export function AboutPage() {
  const { meta, body } = getPageContent('about');

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle} />

      <div className="mt-10">
        <MarkdownProse content={body} />
      </div>
    </div>
  );
}

import { getPageContent, parseProjectsContent } from '../lib/content';
import { PageHeader } from '../components/PageHeader';
import { MarkdownProse } from '../components/MarkdownProse';

export function ProjectsPage() {
  const { meta, body } = getPageContent('projects');
  const sections = parseProjectsContent(body);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle} />

      <div className="mt-12 space-y-16">
        {sections.map((section) => (
          <section key={section.heading}>
            <div className="mb-8 flex items-baseline justify-between border-b border-[#E5DFD3] pb-3">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl">
                {section.heading}
              </h2>
              <span className="text-xs font-medium text-[#57534E] tabular-nums">
                {section.projects.length}{' '}
                {section.projects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {section.projects.map((project) => (
                <article
                  key={project.title}
                  className="flex flex-col border border-[#E5DFD3] bg-[#F4F0E8]/60 p-6 sm:p-7"
                >
                  {project.meta && (
                    <p className="mb-2.5 text-xs font-medium tracking-wide text-[#14532D] tabular-nums">
                      {project.meta}
                    </p>
                  )}
                  <h3 className="font-serif text-xl font-semibold leading-snug text-[#1C1917]">
                    {project.title}
                  </h3>
                  <div className="mt-3 text-[15px]">
                    <MarkdownProse content={project.description} className="text-[15px]" />
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

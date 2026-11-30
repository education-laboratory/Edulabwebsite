import { ArrowRight } from 'lucide-react';
import { getPageContent, parseHomeContent } from '../lib/content';
import { MarkdownProse } from '../components/MarkdownProse';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { meta, body } = getPageContent('home');
  const { intro, activitiesHeading, activities } = parseHomeContent(body);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Editorial Hero */}
      <section className="border-b border-[#E5DFD3] pb-12 sm:pb-16">
        {meta.kicker && (
          <p className="mb-4 text-xs font-medium tracking-wider text-[#57534E] uppercase">
            {meta.kicker}
          </p>
        )}
        <h1 className="max-w-3xl font-serif text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
          {meta.title}
        </h1>
        {meta.subtitle && (
          <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-[#292524] sm:text-xl">
            {meta.subtitle}
          </p>
        )}

        <div className="mt-6 max-w-2xl">
          <MarkdownProse content={intro} />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#14532D] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#0F3F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <span>About EduLab</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/members')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#E5DFD3] bg-[#F4F0E8] px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#14532D]/40 hover:bg-[#EBE6DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <span>Meet Our Members</span>
          </button>
        </div>
      </section>

      {/* Core Activities Grid */}
      {activities.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl">
              {activitiesHeading}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/publications')}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-[#14532D] underline decoration-[#14532D]/40 underline-offset-4 transition-colors hover:text-[#0F3F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <span>Explore publications</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {activities.map((activity, idx) => (
              <div
                key={activity.title}
                className="border border-[#E5DFD3] bg-[#F4F0E8]/60 p-6 sm:p-7"
              >
                <p className="mb-2 text-xs font-medium tracking-wider text-[#14532D] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  {activity.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#292524]">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quiet Directory Links */}
      <section className="border-t border-[#E5DFD3] pt-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('/publications')}
            className="group cursor-pointer border border-[#E5DFD3] bg-[#FBF9F5] p-6 text-left transition-colors hover:border-[#14532D]/50 hover:bg-[#F4F0E8]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#14532D]">
              Publications
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
              Refereed pedagogical papers, conference proceedings, and interdisciplinary outputs.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/news')}
            className="group cursor-pointer border border-[#E5DFD3] bg-[#FBF9F5] p-6 text-left transition-colors hover:border-[#14532D]/50 hover:bg-[#F4F0E8]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#14532D]">
              News & Events
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
              Recent milestones, funding awards, seminars, and working group updates.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="group cursor-pointer border border-[#E5DFD3] bg-[#FBF9F5] p-6 text-left transition-colors hover:border-[#14532D]/50 hover:bg-[#F4F0E8]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#14532D]">
              Join & Collaborate
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
              Open membership across SEMT for staff, researchers, and external collaborators.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
}

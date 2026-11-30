import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPageContent, parsePublicationSections } from '../lib/content';
import { PageHeader } from '../components/PageHeader';

export function PublicationsPage() {
  const { meta, body } = getPageContent('publications');
  const sections = parsePublicationSections(body);
  const categories = ['All', ...sections.map((s) => s.category)];
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const visibleSections =
    activeCategory === 'All'
      ? sections
      : sections.filter((s) => s.category === activeCategory);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle} />

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter publications by category"
        className="mt-8 flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                isActive
                  ? 'bg-[#14532D] text-[#FBF9F5]'
                  : 'border border-[#E5DFD3] bg-[#F4F0E8] text-[#292524] hover:border-[#14532D]/40'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-12">
        {visibleSections.map((section) => (
          <section key={section.category}>
            <div className="flex items-baseline justify-between border-b border-[#E5DFD3] pb-3">
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {section.category}
              </h2>
              <span className="text-xs font-medium text-[#57534E] tabular-nums">
                {section.items.length} {section.items.length === 1 ? 'entry' : 'entries'}
              </span>
            </div>

            <ul className="divide-y divide-[#E5DFD3]">
              {section.items.map((citation, index) => (
                <li
                  key={`${section.category}-${index}`}
                  className="py-5 text-[15px] leading-relaxed text-[#292524] tabular-nums"
                >
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ children }) => <p className="m-0">{children}</p>,
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#14532D] underline decoration-[#14532D]/40 underline-offset-4 hover:text-[#0F3F22]"
                        >
                          {children}
                        </a>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-[#1C1917]">{children}</strong>
                      ),
                      em: ({ children }) => <em className="italic text-[#44403C]">{children}</em>,
                    }}
                  >
                    {citation}
                  </ReactMarkdown>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

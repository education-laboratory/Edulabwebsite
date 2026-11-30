import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownProseProps {
  content: string;
  className?: string;
}

export function MarkdownProse({ content, className = '' }: MarkdownProseProps) {
  return (
    <div className={`max-w-prose text-[16px] leading-[1.7] text-[#1C1917] ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-10 mb-4 border-b border-[#E5DFD3] pb-2 font-serif text-2xl font-semibold tracking-tight text-[#1C1917] first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-7 mb-2.5 font-serif text-xl font-semibold text-[#1C1917]">
              {children}
            </h3>
          ),
          p: ({ children }) => <p className="mb-4 text-[#292524] last:mb-0">{children}</p>,
          ul: ({ children }) => (
            <ul className="mb-5 list-disc space-y-2 pl-5 text-[#292524] marker:text-[#14532D]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-5 list-decimal space-y-2 pl-5 text-[#292524] marker:font-semibold marker:text-[#14532D]">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-[1.65]">{children}</li>,
          a: ({ href, children }) => (
            <a
              href={href}
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="font-medium text-[#14532D] underline decoration-[#14532D]/40 underline-offset-4 transition-colors hover:text-[#0F3F22] hover:decoration-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-[#1C1917]">{children}</strong>
          ),
          em: ({ children }) => <em className="italic text-[#44403C]">{children}</em>,
          code: ({ children }) => (
            <code className="rounded bg-[#F4F0E8] px-1.5 py-0.5 font-mono text-sm text-[#1C1917]">
              {children}
            </code>
          ),
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto border border-[#E5DFD3] bg-[#FBF9F5]">
              <table className="w-full border-collapse text-left text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-[#E5DFD3] bg-[#F4F0E8] text-xs font-semibold tracking-wide text-[#57534E]">
              {children}
            </thead>
          ),
          th: ({ children }) => <th className="px-4 py-3 font-semibold">{children}</th>,
          td: ({ children }) => (
            <td className="border-t border-[#E5DFD3] px-4 py-3 align-top text-[#292524]">
              {children}
            </td>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-6 border-y border-[#E5DFD3] py-4 font-serif text-lg italic text-[#292524]">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

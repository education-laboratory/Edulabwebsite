import { ArrowLeft, Mail } from 'lucide-react';
import { getMemberBySlug } from '../lib/content';
import { MemberPortrait } from '../components/MemberPortrait';
import { MarkdownProse } from '../components/MarkdownProse';

interface MemberDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function MemberDetailPage({ slug, onNavigate }: MemberDetailPageProps) {
  const member = getMemberBySlug(slug);

  if (!member) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/members')}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-sm font-medium text-[#14532D] hover:text-[#0F3F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Members</span>
        </button>

        <h1 className="mt-8 font-serif text-3xl font-semibold text-[#1C1917]">
          Member Profile Not Found
        </h1>
        <p className="mt-3 text-base text-[#57534E]">
          The requested member biography could not be located. Return to the Members directory to browse all profiles.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigate('/members')}
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-sm font-medium text-[#14532D] transition-colors hover:text-[#0F3F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Members</span>
      </button>

      <header className="mt-8 flex flex-col gap-6 border-b border-[#E5DFD3] pb-10 sm:flex-row sm:items-start sm:gap-8">
        <div className="shrink-0">
          <MemberPortrait name={member.name} photo={member.photo} size="detail" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium tracking-wider text-[#14532D] uppercase">
            EduLab Member Profile
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
            {member.name}
          </h1>
          <p className="mt-2 text-base font-medium text-[#292524]">{member.role}</p>
          {member.affiliation && (
            <p className="mt-1 text-sm text-[#57534E]">{member.affiliation}</p>
          )}

          {(member.email || member.orcid) && (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#57534E]">
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-[#14532D] underline decoration-[#14532D]/40 underline-offset-4 hover:text-[#0F3F22]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{member.email}</span>
                </a>
              )}
              {member.orcid && (
                <a
                  href={`https://orcid.org/${member.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#14532D] tabular-nums underline decoration-[#14532D]/40 underline-offset-4 hover:text-[#0F3F22]"
                >
                  ORCID: {member.orcid}
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      <div className="mt-10">
        <MarkdownProse content={member.bio} />
      </div>
    </div>
  );
}

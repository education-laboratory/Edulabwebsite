import { ArrowRight } from 'lucide-react';
import { getMembers } from '../lib/content';
import { PageHeader } from '../components/PageHeader';
import { MemberPortrait } from '../components/MemberPortrait';

interface MembersPageProps {
  onNavigate: (path: string) => void;
}

export function MembersPage({ onNavigate }: MembersPageProps) {
  const members = getMembers();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader
        kicker="People · SEMT, University of Bristol"
        title="Members"
        subtitle="EduLab brings together Pathway 3 teaching specialists, academic colleagues, researchers, and postgraduate contributors across the School of Engineering Mathematics and Technology."
      />

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <article
            key={member.slug}
            className="flex flex-col border border-[#E5DFD3] bg-[#FBF9F5] transition-colors hover:border-[#14532D]/50"
          >
            <button
              type="button"
              onClick={() => onNavigate(`/members/${member.slug}`)}
              className="group flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <MemberPortrait name={member.name} photo={member.photo} size="card" />

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-serif text-xl font-semibold text-[#1C1917] transition-colors group-hover:text-[#14532D]">
                  {member.name}
                </h2>
                <p className="mt-1 text-xs font-medium tracking-wide text-[#14532D]">
                  {member.role}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#57534E]">
                  {member.summary}
                </p>

                <div className="mt-5 flex items-center gap-1.5 border-t border-[#E5DFD3] pt-4 text-sm font-medium text-[#14532D]">
                  <span>View full biography</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

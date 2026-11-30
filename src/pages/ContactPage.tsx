import { FormEvent, useState } from 'react';
import { Mail } from 'lucide-react';
import { getPageContent } from '../lib/content';
import { PageHeader } from '../components/PageHeader';
import { MarkdownProse } from '../components/MarkdownProse';

export function ContactPage() {
  const { meta, body } = getPageContent('contact');
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Joining EduLab');
  const [message, setMessage] = useState('');

  const handleComposeEmail = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[EduLab] ${topic}${name ? ` — ${name}` : ''}`);
    const bodyText = encodeURIComponent(
      `${message || 'Hello EduLab team,'}\n\n${name ? `Best regards,\n${name}` : ''}`
    );
    window.location.href = `mailto:ayush.joshi@bristol.ac.uk?subject=${subject}&body=${bodyText}`;
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <PageHeader kicker={meta.kicker} title={meta.title} subtitle={meta.subtitle} />

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MarkdownProse content={body} />
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-[#E5DFD3] bg-[#F4F0E8]/70 p-6">
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Send an Inquiry
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
              This static site opens a pre-filled email draft directly in your mail client.
            </p>

            <form onSubmit={handleComposeEmail} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium tracking-wide text-[#292524]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Jane Smith"
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#E5DFD3] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#14532D] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium tracking-wide text-[#292524]"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#E5DFD3] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                >
                  <option value="Joining EduLab">Joining EduLab</option>
                  <option value="Seminar or Journal Club">Seminar or Journal Club</option>
                  <option value="Research Collaboration">Research Collaboration</option>
                  <option value="AI in Education Working Group">AI in Education Working Group</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium tracking-wide text-[#292524]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How would you like to get involved?"
                  className="mt-1.5 w-full rounded-md border border-[#E5DFD3] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#14532D] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#14532D] px-4 py-2.5 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#0F3F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Email Draft</span>
              </button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
}

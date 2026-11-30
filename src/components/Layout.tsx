import { ReactNode, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type RoutePath =
  | '/'
  | '/about'
  | '/members'
  | `/members/${string}`
  | '/projects'
  | '/publications'
  | '/news'
  | '/contact';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
}

const NAV_LINKS: Array<{ label: string; path: string }> = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Members', path: '/members' },
  { label: 'Projects', path: '/projects' },
  { label: 'Publications', path: '/publications' },
  { label: 'News', path: '/news' },
];

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const isNavActive = (itemPath: string) => {
    if (itemPath === '/') return currentPath === '/';
    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1C1917]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#14532D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FBF9F5]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#E5DFD3] bg-[#FBF9F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="shrink-0 cursor-pointer font-serif text-xl font-semibold tracking-tight whitespace-nowrap text-[#1C1917] transition-colors hover:text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            EduLab
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleLinkClick(item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 cursor-pointer border-b-2 py-1 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] ${
                    active
                      ? 'border-[#14532D] text-[#14532D]'
                      : 'border-transparent text-[#57534E] hover:border-[#E5DFD3] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              aria-current={currentPath === '/contact' ? 'page' : undefined}
              className={`hidden min-h-[40px] shrink-0 cursor-pointer items-center justify-center rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] md:inline-flex ${
                currentPath === '/contact'
                  ? 'bg-[#0F3F22] text-[#FBF9F5]'
                  : 'bg-[#14532D] text-[#FBF9F5] hover:bg-[#0F3F22]'
              }`}
            >
              Contact Us
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md text-[#1C1917] transition-colors hover:bg-[#F4F0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-[#E5DFD3] bg-[#FBF9F5] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {[...NAV_LINKS, { label: 'Contact Us', path: '/contact' }].map((item) => {
                const active = isNavActive(item.path);
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleLinkClick(item.path)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-md px-3 text-left text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#F4F0E8] text-[#14532D]'
                        : 'text-[#292524] hover:bg-[#F4F0E8]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="mt-20 border-t border-[#E5DFD3] bg-[#F4F0E8]/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="space-y-1">
            <p className="font-serif text-base font-semibold text-[#1C1917]">
              EduLab — Educational Laboratory
            </p>
            <p className="text-sm text-[#57534E]">
              School of Engineering Mathematics and Technology · University of Bristol
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#57534E]">
            {NAV_LINKS.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleLinkClick(item.path)}
                className="cursor-pointer py-1 transition-colors hover:text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="cursor-pointer py-1 transition-colors hover:text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              Contact Us
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

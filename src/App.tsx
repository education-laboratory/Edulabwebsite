/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MembersPage } from './pages/MembersPage';
import { MemberDetailPage } from './pages/MemberDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { NewsPage } from './pages/NewsPage';
import { ContactPage } from './pages/ContactPage';
import { getMemberBySlug } from './lib/content';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    let title = 'EduLab — Educational Laboratory, SEMT';
    if (currentPath === '/about') title = 'About Us — EduLab';
    else if (currentPath === '/members') title = 'Members — EduLab';
    else if (currentPath.startsWith('/members/')) {
      const slug = currentPath.replace('/members/', '');
      const member = getMemberBySlug(slug);
      title = member ? `${member.name} — EduLab` : 'Member Profile — EduLab';
    } else if (currentPath === '/projects') title = 'Projects — EduLab';
    else if (currentPath === '/publications') title = 'Publications — EduLab';
    else if (currentPath === '/news') title = 'News — EduLab';
    else if (currentPath === '/contact') title = 'Contact Us — EduLab';

    document.title = title;
  }, [currentPath]);

  const navigate = (path: string) => {
    const normalized = normalizePath(path);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderPage = () => {
    if (currentPath === '/about') {
      return <AboutPage />;
    }
    if (currentPath === '/members') {
      return <MembersPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/members/')) {
      const slug = currentPath.replace('/members/', '');
      return <MemberDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/projects') {
      return <ProjectsPage />;
    }
    if (currentPath === '/publications') {
      return <PublicationsPage />;
    }
    if (currentPath === '/news') {
      return <NewsPage />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}

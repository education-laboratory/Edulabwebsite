export interface PageMeta {
  kicker: string;
  title: string;
  subtitle: string;
}

export interface PageContent {
  meta: PageMeta;
  body: string;
}

export interface MemberProfile {
  order: number;
  slug: string;
  name: string;
  role: string;
  affiliation: string;
  email: string;
  orcid: string;
  photo: string;
  summary: string;
  bio: string;
}

export interface PublicationSection {
  category: string;
  items: string[];
}

export interface NewsEntry {
  title: string;
  meta: string;
  body: string;
}

export interface HomeContentData {
  intro: string;
  activitiesHeading: string;
  activities: Array<{
    title: string;
    description: string;
  }>;
}

export interface ProjectItem {
  title: string;
  meta: string;
  description: string;
}

export interface ProjectSection {
  heading: string;
  projects: ProjectItem[];
}

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized.trim() };
  }

  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { data: {}, body: normalized.trim() };
  }

  const fmBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const data: Record<string, string> = {};

  for (const line of fmBlock.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let val = line.slice(colonIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }

  return { data, body };
}

const pageFiles = import.meta.glob<string>('../content/pages/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const memberFiles = import.meta.glob<string>('../content/members/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export function getPageContent(
  slug: 'home' | 'about' | 'projects' | 'contact' | 'publications' | 'news'
): PageContent {
  const entry = Object.entries(pageFiles).find(([path]) => path.endsWith(`/${slug}.md`));
  const raw = entry ? entry[1] : '';
  const { data, body } = parseFrontmatter(raw);

  return {
    meta: {
      kicker: data.kicker ?? '',
      title: data.title ?? slug,
      subtitle: data.subtitle ?? '',
    },
    body,
  };
}

export function getMembers(): MemberProfile[] {
  const list: MemberProfile[] = Object.entries(memberFiles).map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw);
    const fallbackSlug = path.split('/').pop()?.replace(/\.md$/, '') ?? 'member';

    return {
      order: Number(data.order ?? 99),
      slug: data.slug || fallbackSlug,
      name: data.name || fallbackSlug,
      role: data.role || '',
      affiliation: data.affiliation || '',
      email: data.email || '',
      orcid: data.orcid || '',
      photo: data.photo || '',
      summary: data.summary || '',
      bio: body,
    };
  });

  return list.sort((a, b) => a.order - b.order);
}

export function getMemberBySlug(slug: string): MemberProfile | undefined {
  return getMembers().find((m) => m.slug === slug);
}

export function parseHomeContent(body: string): HomeContentData {
  const sectionMarker = body.indexOf('\n## ');
  if (sectionMarker === -1) {
    return { intro: body, activitiesHeading: '', activities: [] };
  }

  const intro = body.slice(0, sectionMarker).trim();
  const rest = body.slice(sectionMarker + 1).trim();
  const lines = rest.split('\n');
  const activitiesHeading = lines[0].replace(/^##\s+/, '').trim();
  const activitiesBody = lines.slice(1).join('\n').trim();

  const activities: Array<{ title: string; description: string }> = [];
  const chunks = activitiesBody.split(/^###\s+/m).filter(Boolean);
  for (const chunk of chunks) {
    const chunkLines = chunk.split('\n');
    const title = chunkLines[0].trim();
    const description = chunkLines.slice(1).join('\n').trim();
    if (title) {
      activities.push({ title, description });
    }
  }

  return { intro, activitiesHeading, activities };
}

export function parsePublicationSections(body: string): PublicationSection[] {
  const sections: PublicationSection[] = [];
  const chunks = body.split(/^##\s+/m).filter(Boolean);

  for (const chunk of chunks) {
    const lines = chunk.split('\n');
    const category = lines[0].trim();
    const items = lines
      .slice(1)
      .map((line) => line.trim())
      .filter((line) => line.startsWith('- '))
      .map((line) => line.slice(2).trim());

    if (category && items.length > 0) {
      sections.push({ category, items });
    }
  }

  return sections;
}

export function parseNewsEntries(body: string): NewsEntry[] {
  const entries: NewsEntry[] = [];
  const chunks = body.split(/^##\s+/m).filter(Boolean);

  for (const chunk of chunks) {
    const lines = chunk.split('\n');
    const title = lines[0].trim();
    let idx = 1;
    while (idx < lines.length && lines[idx].trim() === '') idx++;

    let meta = '';
    if (idx < lines.length && lines[idx].trim().startsWith('*') && lines[idx].trim().endsWith('*')) {
      meta = lines[idx].trim().slice(1, -1).trim();
      idx++;
    }

    const entryBody = lines.slice(idx).join('\n').trim();
    if (title) {
      entries.push({ title, meta, body: entryBody });
    }
  }

  return entries;
}

export function parseProjectsContent(body: string): ProjectSection[] {
  const sections: ProjectSection[] = [];
  const sectionChunks = body.split(/^##\s+/m).filter(Boolean);

  for (const sectionChunk of sectionChunks) {
    const sectionLines = sectionChunk.split('\n');
    const heading = sectionLines[0].trim();
    const rest = sectionLines.slice(1).join('\n').trim();
    const projectChunks = rest.split(/^###\s+/m).filter(Boolean);

    const projects: ProjectItem[] = [];
    for (const chunk of projectChunks) {
      const lines = chunk.split('\n');
      const title = lines[0].trim();
      let idx = 1;
      while (idx < lines.length && lines[idx].trim() === '') idx++;

      let meta = '';
      if (idx < lines.length && lines[idx].trim().startsWith('*') && lines[idx].trim().endsWith('*')) {
        meta = lines[idx].trim().slice(1, -1).trim();
        idx++;
      }

      const description = lines.slice(idx).join('\n').trim();
      if (title) {
        projects.push({ title, meta, description });
      }
    }

    if (heading) {
      sections.push({ heading, projects });
    }
  }

  return sections;
}

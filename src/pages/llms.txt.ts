import type { APIRoute } from 'astro';
import config from '../site.config';

export const GET: APIRoute = async () => {
  const posts = import.meta.glob('./blog/**/*.{md,mdx}', { eager: true }) as Record<string, any>;
  const postList = Object.values(posts)
    .filter((p: any) => !p.frontmatter.draft)
    .sort((a: any, b: any) => new Date(b.frontmatter.pubDate).getTime() - new Date(a.frontmatter.pubDate).getTime())
    .map((p: any) => `- [${p.frontmatter.title}](${config.site.url}${p.url}): ${p.frontmatter.description}`)
    .join('\n');

  const socialList = config.identity.social
    ?.map(s => `- ${s.platform}: ${s.url}`)
    .join('\n') ?? '';

  const sections = config.sections
    .map(s => `- ${s.label}: ${s.type} section`)
    .join('\n');

  const body = `# ${config.site.title}

> ${config.site.description}

## About
${config.identity.name}${config.identity.role ? ` — ${config.identity.role}` : ''}${config.identity.affiliation ? ` at ${config.identity.affiliation.name}` : ''}

## Sections
${sections}

## Blog Posts
${postList || 'No posts yet.'}

## Contact
${config.identity.email ? `- Email: ${config.identity.email}` : ''}
${socialList}
`;

  return new Response(body.trim(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

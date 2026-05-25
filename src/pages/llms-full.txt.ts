import type { APIRoute } from 'astro';
import config from '../site.config';

export const GET: APIRoute = async () => {
  const posts = import.meta.glob('./blog/**/*.{md,mdx}', { eager: true }) as Record<string, any>;
  const postEntries = Object.values(posts)
    .filter((p: any) => !p.frontmatter.draft)
    .sort((a: any, b: any) => new Date(b.frontmatter.pubDate).getTime() - new Date(a.frontmatter.pubDate).getTime());

  const socialList = config.identity.social
    ?.map(s => `- ${s.platform}: ${s.url}`)
    .join('\n') ?? '';

  let body = `# ${config.site.title}

> ${config.site.description}

## About
${config.identity.name}${config.identity.role ? ` — ${config.identity.role}` : ''}${config.identity.affiliation ? ` at ${config.identity.affiliation.name}` : ''}

## Contact
${config.identity.email ? `- Email: ${config.identity.email}` : ''}
${socialList}

## Blog Posts
`;

  for (const post of postEntries) {
    const fm = post.frontmatter;
    body += `\n### ${fm.title}\n`;
    body += `Published: ${fm.pubDate}\n`;
    if (fm.description) body += `Summary: ${fm.description}\n`;
    if (fm.keywords?.length) body += `Keywords: ${fm.keywords.join(', ')}\n`;
    body += `URL: ${config.site.url}${post.url}\n`;
  }

  return new Response(body.trim(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

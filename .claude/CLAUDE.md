# www-template

Configurable Astro 5 personal website template.

## Commands

```bash
npm run dev          # Dev server at localhost:4321
npm run build        # Build to dist/
npm run preview      # Preview built site
npm run astro -- check  # Type check
```

## Architecture

- `src/site.config.ts` — Single config file that drives the entire site (identity, sections, theme, SEO)
- `src/types/config.ts` — TypeScript types for the config
- `src/components/sections/` — Section components: TimelineSection, BlogSection, ProjectsSection, PublicationsSection, TeamSection, CustomSection
- `src/components/SectionRenderer.astro` — Dispatches `section.type` to the right component
- `src/utils/jsonld.ts` — JSON-LD schema generators (Person, BlogPosting, WebSite, BreadcrumbList, FAQPage, ScholarlyArticle)
- `src/utils/color.ts` — Accent color utilities

## Key Patterns

- **Theming**: CSS custom properties (`--accent`, `--font-heading`, `--font-body`) injected from `config.theme` in BaseHead.astro
- **Sections**: Data-driven tabs on the landing page. The `sections` array in config defines which tabs appear. To add a new section type: create a component in `sections/`, add it to `SectionRenderer.astro`, and update the `SectionDefinition` type
- **Content**: Markdown files in `src/content/{sectionDir}/`, blog posts in `src/pages/blog/*.mdx`
- **SEO/AEO**: All personal data comes from `src/site.config.ts` — no hardcoded values elsewhere. JSON-LD, Open Graph, canonical URLs, `llms.txt`, breadcrumbs, FAQ schema all auto-generated from config
- **Vite glob constraint**: `import.meta.glob` requires literal strings. Section components glob `../../content/**/*.md` and filter by `contentDir` at build time

## Conventions

- Components: PascalCase.astro in `src/components/`
- Pages: kebab-case in `src/pages/`
- TypeScript strict; 2-space indent
- Run `npm run build` before committing

## Content Schemas

### Timeline (`src/content/timeline/*.md`)
```yaml
title, order, roles: [{title, start, end}], location: {name, icon}, links: [{label, url}], badge, published
```

### Projects (`src/content/projects/*.md`)
```yaml
title, order, status: building|stable|archived, created, updated, summary, links, tags, published
```

### Publications (`src/content/publications/*.md`)
```yaml
title, authors: [], venue, year, order, links, tags, published
```

### Team (`src/content/team/*.md`)
```yaml
name, role, order, photo, links, published
```

### Blog Posts (`src/pages/blog/*.mdx`)
```yaml
layout, title, description, pubDate, keywords, heroImage, audioUrl, draft, faqs: [{q, a}]
```

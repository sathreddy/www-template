# www-template

A configurable Astro 5 personal website template with tabbed sections, MDX blog, and built-in SEO.

Built for personal sites, research lab pages, and portfolios. One config file — no code changes needed.

## Quick Start

```bash
git clone https://github.com/sathreddy/www-template.git my-site
cd my-site
npm install
npm run dev
```

Open http://localhost:4321 — you'll see a working demo site.

Then edit `src/site.config.ts` with your info, replace the example content, change your git remote, and deploy.

## Configuration

Everything is driven by **`src/site.config.ts`**.

### Site Info

```typescript
site: {
  title: "Your Name",
  description: "A short bio.",
  url: "https://yourdomain.com",
}
```

### Identity

```typescript
identity: {
  name: "Your Name",
  type: "Person",  // or "Organization" for a lab/company
  role: "Your Role",
  affiliation: { name: "Company", url: "https://..." },
  email: "you@example.com",
  social: [
    { platform: "github", url: "https://github.com/you" },
    { platform: "x", url: "https://x.com/you" },
  ],
}
```

Supported platforms: `x`, `github`, `linkedin`, `scholar`, `mastodon`, `bluesky`, or any string.

### Sections (Tabs)

Define what tabs appear on your homepage:

```typescript
sections: [
  { id: "experience", label: "Experience", type: "timeline", contentDir: "timeline" },
  { id: "notes",      label: "Notes",      type: "blog" },
  { id: "projects",   label: "Projects",   type: "projects", contentDir: "projects" },
]
```

Built-in section types:

| Type | Content Source | Use Case |
|------|---------------|----------|
| `timeline` | `src/content/timeline/*.md` | Experience, education |
| `blog` | `src/pages/blog/*.mdx` | Notes, writing |
| `projects` | `src/content/projects/*.md` | Side projects |
| `publications` | `src/content/publications/*.md` | Academic papers |
| `team` | `src/content/team/*.md` | Lab/team members |
| `custom` | `src/content/{id}/*.md` | Anything else |

Add, remove, or reorder sections freely.

### Theme

```typescript
theme: {
  accentColor: "#025F4C",
  fonts: {
    heading: "'Instrument Serif', serif",
    body: "'DM Sans', sans-serif",
    googleFontsUrl: "https://fonts.googleapis.com/...",
  },
}
```

## Adding Content

### Blog posts: `src/pages/blog/*.mdx`

```yaml
---
layout: "../../layouts/BlogPost.astro"
title: "Post Title"
description: "Summary"
pubDate: "Jan 01 2025"
keywords: ["tag1", "tag2"]
heroImage: "/image.jpg"       # optional
audioUrl: "/audio/post.mp3"   # optional — shows audio player
draft: true                   # optional — watermarks and hides from feeds
faqs:                         # optional — generates FAQ rich results
  - q: "What is X?"
    a: "X is..."
---
```

### Timeline: `src/content/timeline/*.md`

### Projects: `src/content/projects/*.md`

### Publications: `src/content/publications/*.md`

### Team: `src/content/team/*.md`

See the example files for frontmatter schemas.

## SEO & AEO

Built-in, zero-config:

- Canonical URLs, Open Graph, Twitter Cards
- JSON-LD schemas: Person/Org, BlogPosting, WebSite, BreadcrumbList, FAQPage
- `robots.txt` + auto-generated sitemap
- `llms.txt` + `llms-full.txt` for AI search engines
- `max-snippet:-1` meta for full snippet extraction
- RSS feed at `/rss.xml`

## Commands

```bash
npm run dev          # Dev server
npm run build        # Build to dist/
npm run preview      # Preview built site
npm run astro -- check  # Type check
```

## Deploy

Works with any static host. Push to GitHub and connect:

- **Vercel** / **Netlify** / **Cloudflare Pages**: Zero-config deploy
- **GitHub Pages**: Add the Astro GitHub Pages adapter

## License

MIT

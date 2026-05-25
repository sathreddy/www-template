import type { SiteConfig } from './types/config';

const config: SiteConfig = {
  site: {
    title: "Jane Smith",
    description: "Researcher in computational biology and machine learning.",
    url: "https://janesmith.dev",
    favicon: "/favicon.png",
  },

  identity: {
    name: "Jane Smith",
    alternateName: ["J. Smith"],
    type: "Person",
    role: "Assistant Professor",
    affiliation: {
      name: "MIT CSAIL",
      url: "https://csail.mit.edu",
    },
    email: "jane@example.com",
    social: [
      { platform: "github", url: "https://github.com/janesmith" },
      { platform: "x", url: "https://x.com/janesmith" },
      { platform: "scholar", url: "https://scholar.google.com/citations?user=example" },
      { platform: "linkedin", url: "https://linkedin.com/in/janesmith" },
    ],
  },

  bio: [
    {
      text: 'I lead the <a href="https://csail.mit.edu">Computational Biology Lab</a> at MIT, where we build tools for protein structure prediction and genomic analysis.',
    },
    {
      label: "Interests",
      text: "computational biology, machine learning, protein folding, open-source science.",
    },
  ],

  sections: [
    { id: "experience", label: "Experience", type: "timeline", contentDir: "timeline" },
    { id: "notes", label: "Notes", type: "blog" },
    { id: "projects", label: "Projects", type: "projects", contentDir: "projects" },
  ],

  theme: {
    accentColor: "#025F4C",
    fonts: {
      heading: "'Instrument Serif', serif",
      body: "'DM Sans', sans-serif",
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap",
    },
  },

  footer: {
    text: "Jane Smith",
    startYear: 2024,
  },

  seo: {
    titleTemplate: "%s | Jane Smith",
    defaultImage: "/social.jpg",
    twitterHandle: "@janesmith",
  },
};

export default config;

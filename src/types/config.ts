export interface SiteConfig {
  site: SiteMetadata;
  identity: Identity;
  bio: BioBlock[];
  sections: SectionDefinition[];
  theme: ThemeConfig;
  footer: FooterConfig;
  seo?: SeoConfig;
}

export interface SiteMetadata {
  title: string;
  description: string;
  url: string;
  language?: string;
  favicon?: string;
}

export interface Identity {
  name: string;
  alternateName?: string[];
  type: "Person" | "Organization";
  role?: string;
  affiliation?: { name: string; url?: string };
  email?: string;
  social?: SocialLink[];
}

export interface SocialLink {
  platform: "x" | "github" | "linkedin" | "scholar" | "mastodon" | "bluesky" | "website" | string;
  url: string;
  label?: string;
}

export interface BioBlock {
  text: string;
  label?: string;
}

export interface SectionDefinition {
  id: string;
  label: string;
  icon?: string;
  type: "timeline" | "blog" | "projects" | "publications" | "team" | "custom";
  contentDir?: string;
}

export interface ThemeConfig {
  accentColor: string;
  fonts: {
    heading: string;
    body: string;
    googleFontsUrl?: string;
  };
  linkColor?: string;
  linkUnderlineColor?: string;
}

export interface FooterConfig {
  text: string;
  startYear?: number;
}

export interface SeoConfig {
  titleTemplate?: string;
  defaultImage?: string;
  twitterHandle?: string;
}

export interface FAQ {
  q: string;
  a: string;
}

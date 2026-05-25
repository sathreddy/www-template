import rss from "@astrojs/rss";
import config from "../site.config";

export async function GET() {
  const posts = import.meta.glob("./blog/**/*.{md,mdx}", { eager: true });
  const items = Object.values(posts)
    .filter((post) => !post.frontmatter.draft)
    .map((post) => ({
      title: post.frontmatter.title,
      pubDate: post.frontmatter.pubDate,
      description: post.frontmatter.description,
      link: post.url,
    }));

  return rss({
    title: config.site.title,
    description: config.site.description,
    site: import.meta.env.SITE,
    items,
  });
}

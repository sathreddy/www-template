import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { visit } from 'unist-util-visit';
import config from './src/site.config.ts';

function remarkReadingTime() {
	return (tree, file) => {
		const text = file.toString();
		const words = text.split(/\s+/).filter(Boolean).length;
		file.data.astro.frontmatter.minutesRead = Math.ceil(words / 200);
	};
}

function rehypeWrapTables() {
	return (tree) => {
		visit(tree, 'element', (node, index, parent) => {
			if (node.tagName === 'table' && parent && typeof index === 'number') {
				const wrapper = {
					type: 'element',
					tagName: 'div',
					properties: { className: ['table-wrapper'] },
					children: [node],
				};
				parent.children[index] = wrapper;
			}
		});
	};
}

export default defineConfig({
	site: config.site.url,
	integrations: [mdx(), sitemap(), react()],
	markdown: {
		remarkPlugins: [remarkReadingTime],
		rehypePlugins: [rehypeWrapTables],
	},
});

import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSlug from 'rehype-slug';
import { createHighlighter } from 'shiki';
import { defineConfig } from 'vite';

const highlighter = await createHighlighter({
	themes: ['github-light'],
	langs: ['javascript', 'typescript', 'svelte', 'html', 'css', 'json', 'bash', 'markdown', 'yaml']
});

// mdsvex 0.12 types its plugins with an older version of unified, so these need a cast.
type RehypePlugins = NonNullable<Parameters<typeof mdsvex>[0]>['rehypePlugins'];
const rehypePlugins = [
	rehypeSlug,
	[rehypeAutolinkHeadings, { behavior: 'wrap' }]
] as unknown as RehypePlugins;

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			extensions: ['.svelte', '.md'],
			preprocess: [
				vitePreprocess(),
				mdsvex({
					extensions: ['.md'],
					highlight: {
						highlighter: (code, lang) => {
							const html = highlighter.codeToHtml(code, {
								lang: lang || 'text',
								theme: 'github-light'
							});
							return `{@html \`${html.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`}`;
						}
					},
					rehypePlugins
				})
			],
			adapter: adapter()
		})
	]
});

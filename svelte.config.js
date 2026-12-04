import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex'

/** @returns {(tree: any) => void} */
function rehypeLinksNewTab() {
	/** @param {any} node */
	const visit = (node) => {
		if (node?.type === 'element' && node.tagName === 'a') {
			node.properties ??= {};
			const href = node.properties.href;
			if (!node.properties.target && !(typeof href === 'string' && href.startsWith('#'))) {
				node.properties.target = '_blank';
				node.properties.rel = 'noopener noreferrer';
			}
		}
		if (Array.isArray(node?.children)) {
			for (const child of node.children) visit(child);
		}
	};
	return visit;
}

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
	extensions: ['.md'],
	rehypePlugins: [rehypeLinksNewTab],
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md'],
	preprocess: [vitePreprocess(), mdsvex(mdsvexOptions)],
	kit: { adapter: adapter() },
};

export default config;

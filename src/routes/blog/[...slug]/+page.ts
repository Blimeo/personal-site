import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { Post } from '$lib/types';

type PostModule = {
	default: Component;
	metadata: Post;
};

const modules = import.meta.glob<PostModule>('/src/posts/**/*.md');

export async function load({ params }) {
	const loader = modules[`/src/posts/${params.slug}.md`];
	if (!loader) {
		error(404, `Could not find post: ${params.slug}`);
	}

	try {
		const post = await loader();
		return {
			content: post.default,
			meta: post.metadata
		};
	} catch (e) {
		console.error('Error loading post:', e);
		error(500, `Internal error loading post: ${params.slug}`);
	}
}

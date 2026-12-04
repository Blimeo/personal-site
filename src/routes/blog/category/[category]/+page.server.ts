import { getPosts } from '$lib/server/posts';

export function load({ params }) {
	return {
		posts: getPosts().filter((post) => post.categories.includes(params.category))
	};
}

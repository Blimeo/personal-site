import type { Post } from '$lib/types';

type PostModule = {
	metadata?: Record<string, unknown>;
};

const modules = import.meta.glob<PostModule>('/src/posts/**/*.md', { eager: true });

export function getPosts(): Post[] {
	const posts: Post[] = [];

	for (const [path, file] of Object.entries(modules)) {
		const slug = path.replace('/src/posts/', '').replace('.md', '');
		const metadata = file?.metadata;
		if (!metadata || !metadata.published || !slug) continue;

		const lat = parseFloat(String(metadata.lat ?? metadata.latitude));
		const long = parseFloat(String(metadata.long ?? metadata.longitude));

		posts.push({
			title: String(metadata.title),
			slug,
			description: String(metadata.description ?? ''),
			date: String(metadata.date),
			categories: Array.isArray(metadata.categories) ? (metadata.categories as string[]) : [],
			published: true,
			...(!Number.isNaN(lat) && !Number.isNaN(long) && { lat, long })
		});
	}

	return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

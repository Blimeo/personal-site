<script lang="ts">
	import { formatDate } from '$lib/utils';
	import type { Post } from '$lib/types';

	let { posts }: { posts: Post[] } = $props();
</script>

<ul class="list-disc list-inside space-y-1">
	{#each posts as post}
		<li>
			<a class="text-sky-400 hover:underline" href={'/blog/' + post.slug}>{post.title}</a>
			-
			<span class="text-gray-500 text-sm">{formatDate(post.date)}</span>
			{#each post.categories as category}
				<a href={'/blog/category/' + category}>
					<span class="rounded-full bg-gray-200 text-gray-500 text-sm px-2 py-1 mx-1"
						>&num;{category}</span
					>
				</a>
			{/each}
		</li>
	{/each}
</ul>

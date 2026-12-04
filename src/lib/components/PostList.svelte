<script lang="ts">
	import type { Post } from '$lib/types';

	let { posts }: { posts: Post[] } = $props();

	const shortDateFormatter = new Intl.DateTimeFormat('en', {
		month: 'short',
		day: 'numeric'
	});

	function parseDate(date: string) {
		return new Date(date.replaceAll('-', '/'));
	}

	function formatShortDate(date: string) {
		return shortDateFormatter.format(parseDate(date));
	}

	let groupedByYear = $derived.by(() => {
		const groups: { year: number; posts: Post[] }[] = [];
		for (const post of posts) {
			const year = parseDate(post.date).getFullYear();
			const last = groups[groups.length - 1];
			if (last && last.year === year) {
				last.posts.push(post);
			} else {
				groups.push({ year, posts: [post] });
			}
		}
		return groups;
	});
</script>

<div class="space-y-6">
	{#each groupedByYear as group}
		<section>
			<h2 class="text-xs font-semibold tracking-wider text-gray-400 mb-1.5">
				{group.year}
			</h2>
			<ul class="divide-y divide-gray-200/70">
				{#each group.posts as post}
					<li
						class="flex items-baseline gap-3 py-1.5 -mx-2 px-2 rounded transition-colors hover:bg-gray-100/80"
					>
						<time
							datetime={post.date}
							class="w-12 shrink-0 text-xs text-gray-400 tabular-nums"
						>
							{formatShortDate(post.date)}
						</time>
						<div
							class="flex flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 min-w-0"
						>
							<a
								class="text-sm font-medium text-gray-800 hover:text-sky-500 transition-colors"
								href={'/blog/' + post.slug}
							>
								{post.title}
							</a>
							{#if post.categories.length > 0}
								<div class="flex flex-wrap gap-1.5">
									{#each post.categories as category}
										<a
											href={'/blog/category/' + category}
											class="rounded-full bg-gray-200/70 hover:bg-gray-200 text-gray-500 hover:text-gray-700 text-xs px-2 py-0.5 transition-colors"
										>
											&num;{category}
										</a>
									{/each}
								</div>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>

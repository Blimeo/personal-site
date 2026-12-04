<script lang="ts">
	import { page } from '$app/state';
	import PostList from '$lib/components/PostList.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Blog - Matthew Ye</title>
	<meta name="description" content="Matthew Ye's blog" />
</svelte:head>

<div class="px-2 sm:px-4 py-4">
	<div class="flex items-baseline justify-between gap-4 pb-3 mb-4 border-b border-gray-200/80">
		<h1 class="text-xl font-semibold tracking-tight text-gray-900">
			#{page.params.category}
		</h1>
		<a href="/blog" class="text-sky-500 text-xs hover:underline">(all posts)</a>
	</div>
	<PostList posts={data.posts} />
</div>

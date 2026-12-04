<script lang="ts">
	import { page } from '$app/state';
	import PostList from '$lib/components/PostList.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Blog - Matthew Ye</title>
	<meta name="description" content="Matthew Ye's blog" />
</svelte:head>

<div class="px-2 sm:px-4 py-2.5">
	<h1 class="text-2xl font-bold mb-2">posts tagged: #{page.params.category}</h1>
	<div class="mb-2">
		<a href="/blog" class="text-sky-400 text-xs hover:underline">(remove tag filter)</a>
	</div>
	<PostList posts={data.posts} />
</div>

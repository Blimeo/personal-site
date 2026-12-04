<script lang="ts">
	import { slide } from 'svelte/transition';
	import PostList from '$lib/components/PostList.svelte';
	import TravelMap from '$lib/components/TravelMap.svelte';

	let { data } = $props();
	let showMap = $state(false);
</script>

<svelte:head>
	<title>Blog - Matthew Ye</title>
	<meta name="description" content="Matthew Ye's blog" />
</svelte:head>

<div class="px-2 sm:px-4 py-4">
	<button
		onclick={() => (showMap = !showMap)}
		class="text-xs text-gray-500 hover:text-gray-800 hover:underline mb-4 cursor-pointer focus:outline-none"
	>
		({showMap ? 'close' : 'open'} map)
	</button>
	{#if showMap}
		<div transition:slide={{ duration: 300 }} class="h-56 sm:h-80 w-full mb-6">
			<TravelMap posts={data.posts} />
		</div>
	{/if}
	<PostList posts={data.posts} />
</div>

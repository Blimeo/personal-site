<script lang="ts">
	import { slide } from 'svelte/transition';
	import { formatDate } from '$lib/utils';
	import TravelMap from '$lib/components/TravelMap.svelte';

	let { data } = $props();
	let showMap = $state(false);

	let coords = $derived.by(() => {
		const meta = data.meta as Record<string, unknown>;
		const lat = parseFloat(String(meta.lat ?? meta.latitude));
		const long = parseFloat(String(meta.long ?? meta.longitude));
		return !Number.isNaN(lat) && !Number.isNaN(long) ? { lat, long } : null;
	});
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
</svelte:head>

<div class="px-2 sm:px-4 py-2.5">
	<article>
		<hgroup>
			<h1 class="text-2xl font-bold">{data.meta.title}</h1>
			<p class="text-gray-500 text-sm py-1">{formatDate(data.meta.date)}</p>
		</hgroup>

		<div class="flex flex-wrap">
			{#each data.meta.categories as category}
				<a href={'/blog/category/' + category}>
					<span class="rounded-full bg-gray-200 text-gray-500 text-sm px-2 py-1 mx-1"
						>&num;{category}</span
					>
				</a>
			{/each}
		</div>

		<div class="flex items-center gap-3 mt-1">
			<a href="/blog" class="text-sky-400 text-xs hover:underline">(back to posts)</a>
			{#if coords}
				<button
					onclick={() => (showMap = !showMap)}
					class="text-gray-500 hover:text-gray-800 text-xs hover:underline cursor-pointer focus:outline-none"
				>
					({showMap ? 'hide map' : 'see on map'})
				</button>
			{/if}
		</div>

		{#if showMap && coords}
			<div transition:slide={{ duration: 300 }} class="h-56 sm:h-72 w-full mt-3">
				<TravelMap
					posts={[{ title: data.meta.title, lat: coords.lat, long: coords.long }]}
					center={[coords.long, coords.lat]}
					zoom={6}
				/>
			</div>
		{/if}

		<div class="prose mt-4 max-w-none">
			<data.content />
		</div>
	</article>
</div>

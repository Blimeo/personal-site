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

<div class="px-2 sm:px-4 py-4">
	<article>
		<header class="pb-4 border-b border-gray-200/80">
			<h1 class="text-2xl font-semibold tracking-tight text-gray-900">
				{data.meta.title}
			</h1>

			<div
				class="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-gray-400"
			>
				<div class="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
					<time datetime={data.meta.date} class="tabular-nums">
						{formatDate(data.meta.date)}
					</time>
					{#if data.meta.categories?.length}
						<span aria-hidden="true" class="text-gray-300">&middot;</span>
						<div class="flex flex-wrap gap-1.5">
							{#each data.meta.categories as category}
								<a
									href={'/blog/category/' + category}
									class="rounded-full bg-gray-200/70 hover:bg-gray-200 text-gray-500 hover:text-gray-700 px-2 py-0.5 transition-colors"
								>
									&num;{category}
								</a>
							{/each}
						</div>
					{/if}
				</div>

				<div class="flex items-center gap-3">
					<a href="/blog" class="text-sky-500 hover:underline">(back to posts)</a>
					{#if coords}
						<button
							onclick={() => (showMap = !showMap)}
							class="text-gray-500 hover:text-gray-800 hover:underline cursor-pointer focus:outline-none"
						>
							({showMap ? 'hide map' : 'see on map'})
						</button>
					{/if}
				</div>
			</div>

			{#if showMap && coords}
				<div transition:slide={{ duration: 300 }} class="h-56 sm:h-72 w-full mt-4">
					<TravelMap
						posts={[{ title: data.meta.title, lat: coords.lat, long: coords.long }]}
						center={[coords.long, coords.lat]}
						zoom={6}
					/>
				</div>
			{/if}
		</header>

		<div class="prose mt-5 max-w-none">
			<data.content />
		</div>
	</article>
</div>

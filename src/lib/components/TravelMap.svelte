<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { fade } from 'svelte/transition';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
	import type { Map, Marker } from 'maplibre-gl';

	interface MapMarker {
		title: string;
		slug?: string;
		lat?: number;
		long?: number;
	}

	interface Props {
		posts?: MapMarker[];
		zoom?: number;
		center?: [number, number];
	}

	let { posts = [], zoom = 1, center = [0, 20] }: Props = $props();

	let mapElement: HTMLDivElement;
	let map: Map | undefined;
	let maplibregl: typeof import('maplibre-gl') | undefined;
	let markers: { marker: Marker; el: HTMLDivElement; post: MapMarker }[] = [];
	let resizeObserver: ResizeObserver | undefined;
	let activePost: MapMarker | null = $state(null);

	onMount(async () => {
		const mgl = await import('maplibre-gl');
		mgl.setWorkerUrl(workerUrl);
		maplibregl = mgl;

		map = new mgl.Map({
			container: mapElement,
			style: 'https://tiles.openfreemap.org/styles/liberty',
			center,
			zoom,
			attributionControl: false
		});

		map.addControl(new mgl.NavigationControl({ showCompass: false }), 'bottom-right');
		map.on('click', () => {
			activePost = null;
		});

		updateMarkers();

		resizeObserver = new ResizeObserver(() => map?.resize());
		resizeObserver.observe(mapElement);
	});

	onDestroy(() => {
		clearMarkers();
		map?.remove();
		resizeObserver?.disconnect();
	});

	$effect(() => {
		if (map && maplibregl && posts) {
			updateMarkers();
		}
	});

	$effect(() => {
		for (const item of markers) {
			item.el.classList.toggle('is-active', item.post === activePost);
		}
	});

	function clearMarkers() {
		for (const item of markers) item.marker.remove();
		markers = [];
	}

	function updateMarkers() {
		if (!map || !maplibregl) return;
		const mgl = maplibregl;
		const currentMap = map;
		clearMarkers();

		for (const post of posts) {
			if (post.lat == null || post.long == null) continue;

			const el = document.createElement('div');
			el.className = 'travel-pin';
			const dot = document.createElement('span');
			dot.className = 'travel-pin-dot';
			el.appendChild(dot);

			const marker = new mgl.Marker({ element: el })
				.setLngLat([post.long, post.lat])
				.addTo(currentMap);

			let lastPointerType = 'mouse';
			el.addEventListener('pointerdown', (e) => {
				lastPointerType = e.pointerType;
			});
			el.addEventListener('mouseenter', () => {
				activePost = post;
			});
			el.addEventListener('click', (e) => {
				e.stopPropagation();
				activePost = post;
				if (lastPointerType === 'mouse' && post.slug) {
					window.open('/blog/' + post.slug, '_blank');
				}
			});

			markers.push({ marker, el, post });
		}
	}
</script>

<div class="map-wrapper">
	<div class="map-container" bind:this={mapElement}></div>

	{#if activePost}
		<div
			transition:fade={{ duration: 120 }}
			class="absolute bottom-3 left-3 z-10 max-w-[calc(100%-4.5rem)]"
		>
			{#if activePost.slug}
				<a
					href={'/blog/' + activePost.slug}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex max-w-full items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border border-gray-200/80 shadow-sm px-3.5 py-1.5 text-xs hover:border-gray-300 transition-colors"
				>
					<span class="font-medium text-gray-800 truncate">{activePost.title}</span>
					<span class="text-gray-300" aria-hidden="true">&middot;</span>
					<span class="text-sky-500 font-medium whitespace-nowrap">Read post &rarr;</span>
				</a>
			{:else}
				<div
					class="inline-flex max-w-full items-center rounded-full bg-white/90 backdrop-blur-sm border border-gray-200/80 shadow-sm px-3.5 py-1.5 text-xs"
				>
					<span class="font-medium text-gray-800 truncate">{activePost.title}</span>
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
	.map-wrapper {
		position: relative;
		width: 100%;
		height: 100%;
		background: #f8f9fa;
		border-radius: 8px;
		overflow: hidden;
		z-index: 1;
	}

	.map-container {
		width: 100%;
		height: 100%;
	}

	:global(.travel-pin) {
		width: 18px;
		height: 18px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
	}

	:global(.travel-pin:hover),
	:global(.travel-pin.is-active) {
		z-index: 10;
	}

	:global(.travel-pin-dot) {
		width: 10px;
		height: 10px;
		border-radius: 9999px;
		background: #0284c7;
		border: 2px solid #ffffff;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
		transition: transform 0.15s ease, background-color 0.15s ease;
	}

	:global(.travel-pin:hover .travel-pin-dot),
	:global(.travel-pin.is-active .travel-pin-dot) {
		transform: scale(1.35);
		background: #0369a1;
	}
</style>

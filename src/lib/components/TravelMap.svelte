<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
	import type { Map, Marker } from 'maplibre-gl';
	import type { Post } from '$lib/types';

	interface Props {
		posts?: Post[];
		zoom?: number;
		center?: [number, number];
	}

	let { posts = [], zoom = 1, center = [0, 20] }: Props = $props();

	let mapElement: HTMLDivElement;
	let map: Map | undefined;
	let maplibregl: typeof import('maplibre-gl') | undefined;
	let markers: Marker[] = [];
	let resizeObserver: ResizeObserver | undefined;

	onMount(async () => {
		const mgl = await import('maplibre-gl');
		mgl.setWorkerUrl(workerUrl);
		maplibregl = mgl;

		map = new mgl.Map({
			container: mapElement,
			style: 'https://tiles.openfreemap.org/styles/liberty',
			center,
			zoom,
			attributionControl: { compact: true }
		});

		map.addControl(new mgl.NavigationControl({ showCompass: false }), 'bottom-right');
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

	function clearMarkers() {
		for (const m of markers) m.remove();
		markers = [];
	}

	function updateMarkers() {
		if (!map || !maplibregl) return;
		const mgl = maplibregl;
		const currentMap = map;
		clearMarkers();

		for (const post of posts) {
			if (post.lat == null || post.long == null) continue;

			const popup = new mgl.Popup({
				offset: 36,
				closeButton: false,
				closeOnClick: false
			})
				.setLngLat([post.long, post.lat])
				.setHTML(
					`<div class="popup-content"><strong>${post.title}</strong><br/><span class="click-hint">Click to read post</span></div>`
				);

			const marker = new mgl.Marker()
				.setLngLat([post.long, post.lat])
				.addTo(currentMap);

			const el = marker.getElement();
			el.style.cursor = 'pointer';
			el.addEventListener('mouseenter', () => popup.addTo(currentMap));
			el.addEventListener('mouseleave', () => popup.remove());
			el.addEventListener('click', () => {
				if (post.slug) window.open('/blog/' + post.slug, '_blank');
			});

			markers.push(marker);
		}
	}
</script>

<div class="map-container" bind:this={mapElement}></div>

<style>
	.map-container {
		width: 100%;
		height: 100%;
		background: #f8f9fa;
		border-radius: 8px;
		overflow: hidden;
		z-index: 1;
	}

	:global(.maplibregl-popup-content) {
		border-radius: 4px;
		padding: 12px;
		font-family: sans-serif;
		text-align: center;
	}

	:global(.click-hint) {
		font-size: 0.8em;
		color: #666;
	}
</style>

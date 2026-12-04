<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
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

			const popupHtml = post.slug
				? `<div class="popup-content"><strong>${post.title}</strong><br/><span class="click-hint">Click to read post</span></div>`
				: `<div class="popup-content"><strong>${post.title}</strong></div>`;

			const popup = new mgl.Popup({
				offset: 12,
				closeButton: false,
				closeOnClick: false
			})
				.setLngLat([post.long, post.lat])
				.setHTML(popupHtml);

			const el = document.createElement('div');
			el.className = 'travel-pin';
			if (!post.slug) el.style.cursor = 'default';
			const dot = document.createElement('span');
			dot.className = 'travel-pin-dot';
			el.appendChild(dot);

			const marker = new mgl.Marker({ element: el })
				.setLngLat([post.long, post.lat])
				.addTo(currentMap);

			el.addEventListener('mouseenter', () => popup.addTo(currentMap));
			el.addEventListener('mouseleave', () => popup.remove());
			if (post.slug) {
				el.addEventListener('click', () => window.open('/blog/' + post.slug, '_blank'));
			}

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

	:global(.travel-pin) {
		width: 18px;
		height: 18px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
	}

	:global(.travel-pin:hover) {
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

	:global(.travel-pin:hover .travel-pin-dot) {
		transform: scale(1.35);
		background: #0369a1;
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

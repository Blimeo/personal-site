<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import 'leaflet/dist/leaflet.css';
	import markerIcon from 'leaflet/dist/images/marker-icon.png';
	import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
	import markerShadow from 'leaflet/dist/images/marker-shadow.png';
	import type { Post } from '$lib/types';

	interface Props {
		posts?: Post[];
		zoom?: number;
		center?: [number, number];
	}

	let { posts = [], zoom = 2, center = [20, 0] }: Props = $props();

	let mapElement: HTMLDivElement;
	let map: any;
	let L: any;
	let leafletLayerGroup: any;
	let resizeObserver: ResizeObserver | undefined;

	onMount(async () => {
		L = (await import('leaflet')).default;

		delete L.Icon.Default.prototype._getIconUrl;
		L.Icon.Default.mergeOptions({
			iconRetinaUrl: markerIcon2x,
			iconUrl: markerIcon,
			shadowUrl: markerShadow
		});

		map = L.map(mapElement, {
			center,
			zoom,
			zoomControl: false,
			attributionControl: false
		});

		L.tileLayer(
			'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
			{
				attribution: 'Tiles &copy; Esri',
				maxZoom: 19
			}
		).addTo(map);

		L.control.zoom({ position: 'bottomright' }).addTo(map);

		leafletLayerGroup = L.layerGroup().addTo(map);
		updateMarkers();

		resizeObserver = new ResizeObserver(() => map?.invalidateSize());
		resizeObserver.observe(mapElement);
	});

	onDestroy(() => {
		map?.remove();
		resizeObserver?.disconnect();
	});

	$effect(() => {
		if (map && L && posts) {
			updateMarkers();
		}
	});

	function updateMarkers() {
		if (!leafletLayerGroup) return;
		leafletLayerGroup.clearLayers();

		posts
			.filter((marker) => marker.lat != null && marker.long != null)
			.forEach((marker) => {
				const m = L.marker([marker.lat, marker.long]).bindPopup(`
					<div class="popup-content">
						<strong>${marker.title}</strong>
						<br/>
						<span class="click-hint">Click to read post</span>
					</div>
				`);

				m.on('mouseover', () => m.openPopup());
				m.on('click', () => {
					if (marker.slug) window.open('/blog/' + marker.slug, '_blank');
				});

				leafletLayerGroup.addLayer(m);
			});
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

	:global(.leaflet-popup-content-wrapper) {
		border-radius: 4px;
		padding: 0;
		font-family: sans-serif;
	}

	:global(.leaflet-popup-content) {
		margin: 12px;
		text-align: center;
	}

	:global(.click-hint) {
		font-size: 0.8em;
		color: #666;
	}
</style>

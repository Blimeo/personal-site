<script lang="ts">
	interface Props {
		src: string;
		caption?: string;
		width?: number;
		priority?: boolean;
	}

	let { src, caption = '', width = 1200, priority = false }: Props = $props();

	const ALL_BREAKPOINTS = [480, 800, 1200, 1600];

	function wsrvUrl(w: number) {
		return `https://wsrv.nl/?url=${encodeURIComponent(src)}&w=${w}&q=80&output=webp&we`;
	}

	let breakpoints = $derived(ALL_BREAKPOINTS.filter((w) => w <= Math.max(width * 2, 480)));
	let srcset = $derived(breakpoints.map((w) => `${wsrvUrl(w)} ${w}w`).join(', '));
	let maxDisplayWidth = $derived(Math.min(width, 968));
	let sizes = $derived(`(min-width: ${maxDisplayWidth + 64}px) ${maxDisplayWidth}px, calc(100vw - 4rem)`);
	let fallbackSrc = $derived(wsrvUrl(breakpoints[breakpoints.length - 1] ?? 1200));
</script>

<figure
	class="flex w-full flex-col items-center mx-auto justify-center"
	style="max-width: {width}px"
>
	<img
		src={fallbackSrc}
		{srcset}
		{sizes}
		loading={priority ? 'eager' : 'lazy'}
		fetchpriority={priority ? 'high' : undefined}
		decoding="async"
		class="max-h-[90dvh] w-auto max-w-full mx-auto rounded-md ring-1 ring-black/10 shadow-sm"
		alt={caption || 'Image'}
	/>

	{#if caption}
		<figcaption class="mt-2 text-center text-gray-500 text-sm">
			{caption}
		</figcaption>
	{/if}
</figure>

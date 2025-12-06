<script>
    import { Image as UnpicImage } from "@unpic/svelte";

    export let src;
    export let caption = "";
    export let width = 1200;
</script>

<figure
    class="flex w-full flex-col items-center mx-auto justify-center"
    style="max-width: {width}px"
>
    <UnpicImage
        {src}
        layout="constrained"
        {width}
        breakpoints={[600, 900, 1200]}
        fallback="wsrv"
        class="max-h-[90dvh] !w-auto !max-w-full mx-auto"
        alt={caption || "Image"}
    />

    {#if caption}
        <figcaption class="mt-2 text-center text-gray-500 text-sm">
            {caption}
        </figcaption>
    {/if}
</figure>

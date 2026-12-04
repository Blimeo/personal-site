<script lang="ts">
	interface Props {
		title: string;
		url: string;
		description: string;
		built_with: string;
	}

	let { title, url, description, built_with }: Props = $props();
</script>

<div
	class="bg-white text-gray-500 rounded-lg border border-gray-200 shadow-sm flex flex-col p-2 sm:p-5"
>
	<p>
		<a class="text-sky-400 hover:underline" target="_blank" href={url}>{title}</a>: {description}
	</p>
	<p class="text-xs mt-2">
		Built with: {built_with}
	</p>
</div>

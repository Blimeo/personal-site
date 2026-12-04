<script lang="ts">
	interface Props {
		title: string;
		url: string;
		description: string;
		built_with: string;
	}

	let { title, url, description, built_with }: Props = $props();
</script>

<li class="py-3.5 first:pt-1.5 -mx-2 px-2 rounded transition-colors hover:bg-gray-100/80">
	<a
		class="text-sm font-medium text-gray-800 hover:text-sky-500 transition-colors"
		target="_blank"
		rel="noopener noreferrer"
		href={url}
	>
		{title} <span class="text-gray-400 font-normal">&nearr;</span>
	</a>
	<p class="mt-1 text-sm text-gray-600 leading-relaxed">
		{description}
	</p>
	<p class="mt-1.5 text-xs text-gray-400">
		Built with: {built_with}
	</p>
</li>

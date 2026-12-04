<script lang="ts">
	import ProjectCard from '$lib/components/ProjectCard.svelte';

	const projects = [
		{
			title: 'LLMs.txt generator',
			url: 'https://github.com/Blimeo/llms-txt-generator',
			description:
				'A tool to generate and maintain llms.txt files for static sites with automatic change detection and webhook support.',
			built_with:
				'Next, Python, Supabase OAuth+Postgres+object storage, Google Cloud Tasks + Cloud Run'
		},
		{
			title: 'fitme',
			url: 'https://github.com/Blimeo/fitme',
			description:
				'A social network allowing users to share and discover fashion inspiration.',
			built_with: 'React, Redux, Flask, MongoDB, S3, Detectron2 for object segmentation'
		},
		{
			title: 'Sketch Completion',
			url: 'https://github.com/sketch-completion-web/',
			description:
				'Webapp that converts user-drawn sketches into realistic (ish) images using a GAN.',
			built_with: 'React.js canvas, Flask, PyTorch (for GAN)'
		}
	];
</script>

<svelte:head>
	<title>Projects - Matthew Ye</title>
	<meta name="description" content="Matthew Ye's projects" />
</svelte:head>

<div class="px-2 sm:px-4 py-4">
	<ul class="divide-y divide-gray-200/70">
		{#each projects as project}
			<ProjectCard {...project} />
		{/each}
	</ul>
</div>

<script lang="ts">
	const socialLinks = [
		{
			label: 'Email',
			href: 'mailto:matthew.ye4@gmail.com',
			color: '#7f7f7f',
			path: 'M41.1,25H22.9l9.1,7.1L41.1,25z M44,26.6l-12,9.3l-12-9.3V39h24V26.6z M0,0v64h64V0H0z M47,42H17V22h30V42z'
		},
		{
			label: 'GitHub',
			href: 'https://github.com/blimeo',
			color: '#24292e',
			path: 'M0,0v64h64V0H0z M37.1,47.2c-0.8,0.2-1.1-0.3-1.1-0.8c0-0.5,0-2.3,0-4.4c0-1.5-0.5-2.5-1.1-3 c3.6-0.4,7.3-1.7,7.3-7.9c0-1.7-0.6-3.2-1.6-4.3c0.2-0.4,0.7-2-0.2-4.2c0,0-1.3-0.4-4.4,1.6c-1.3-0.4-2.6-0.5-4-0.5 c-1.4,0-2.7,0.2-4,0.5c-3.1-2.1-4.4-1.6-4.4-1.6c-0.9,2.2-0.3,3.8-0.2,4.2c-1,1.1-1.6,2.5-1.6,4.3c0,6.1,3.7,7.5,7.3,7.9 c-0.5,0.4-0.9,1.1-1,2.1c-0.9,0.4-3.2,1.1-4.7-1.3c0,0-0.8-1.5-2.5-1.6c0,0-1.6,0-0.1,1c0,0,1,0.5,1.8,2.3c0,0,0.9,3.1,5.4,2.1 c0,1.3,0,2.3,0,2.7c0,0.4-0.3,0.9-1.1,0.8C20.6,45.1,16,39.1,16,32c0-8.8,7.2-16,16-16c8.8,0,16,7.2,16,16 C48,39.1,43.4,45.1,37.1,47.2z'
		},
		{
			label: 'LinkedIn',
			href: 'https://www.linkedin.com/in/matthewye2001/',
			color: '#007fb1',
			path: 'M0,0v64h64V0H0z M25.8,44h-5.4V26.6h5.4V44z M23.1,24.3c-1.7,0-3.1-1.4-3.1-3.1c0-1.7,1.4-3.1,3.1-3.1 c1.7,0,3.1,1.4,3.1,3.1C26.2,22.9,24.8,24.3,23.1,24.3z M46,44h-5.4v-8.4c0-2,0-4.6-2.8-4.6c-2.8,0-3.2,2.2-3.2,4.5V44h-5.4V26.6 h5.2V29h0.1c0.7-1.4,2.5-2.8,5.1-2.8c5.5,0,6.5,3.6,6.5,8.3V44z'
		},
		{
			label: 'SoundCloud',
			href: 'https://soundcloud.com/blimeo',
			color: '#FF5700',
			path: 'M0,0v64h64V0H0z M18.5,36.3c0,0.7-0.6,1.2-1.2,1.2c-0.7,0-1.2-0.6-1.2-1.2v-4.9c0-0.6,0.6-1.1,1.2-1.1 c0.7,0,1.2,0.5,1.2,1.1V36.3z M23.4,37.5c0,0.7-0.6,1.2-1.2,1.2S21,38.2,21,37.5V29c0-0.6,0.6-1.1,1.2-1.1s1.2,0.5,1.2,1.1V37.5z  M28.4,37.5c0,0.7-0.6,1.2-1.2,1.2c-0.7,0-1.2-0.6-1.2-1.2V26.2c0-0.6,0.6-1.1,1.2-1.1c0.7,0,1.2,0.5,1.2,1.1V37.5z M43.6,38.7 c0,0-12.1,0-12.2,0c-0.3,0-0.5-0.2-0.5-0.5V24.3c0-0.3,0.1-0.4,0.4-0.5c0.9-0.3,1.8-0.5,2.8-0.5c4,0,7.4,3.1,7.7,7.1 c0.5-0.2,1.1-0.3,1.7-0.3c2.4,0,4.4,2,4.4,4.4C48,36.8,46,38.7,43.6,38.7z'
		},
		{
			label: 'Spotify',
			href: 'https://open.spotify.com/user/blimeo?si=c350ffb745164b48',
			color: '#2EBD59',
			path: 'M39,37.7c-4.2-2.6-9.4-3.2-15.5-1.8c-0.5,0.1-0.9,0.7-0.8,1.2c0.1,0.5,0.7,0.9,1.2,0.7c5.6-1.3,10.3-0.8,14.1,1.5 c0.5,0.3,1.1,0.1,1.4-0.3C39.6,38.6,39.5,38,39,37.7z M40.9,33c-4.9-3-12.2-3.9-18-2.1c-0.7,0.2-1,0.9-0.8,1.6 c0.2,0.7,0.9,1,1.6,0.8c5.1-1.5,11.6-0.8,15.9,1.9c0.6,0.4,1.4,0.2,1.7-0.4C41.7,34.1,41.5,33.4,40.9,33z M0,0v64h64V0H0z M32,48 c-8.8,0-16-7.2-16-16c0-8.8,7.2-16,16-16c8.8,0,16,7.2,16,16C48,40.8,40.8,48,32,48z M43,27.6c-5.9-3.5-15.3-3.9-21-2.1 c-0.8,0.2-1.2,1.1-1,1.9c0.2,0.8,1.1,1.2,1.9,1c4.9-1.5,13.4-1.2,18.6,1.9c0.7,0.4,1.6,0.2,2.1-0.5C43.9,29,43.7,28,43,27.6z'
		}
	];
</script>

<svelte:head>
	<title>Matthew Ye</title>
	<meta name="description" content="Developer, producer, writer." />
	<meta property="og:title" content="Matthew Ye" />
	<meta property="og:type" content="profile" />
	<meta property="og:image" content="/capybara.webp" />
</svelte:head>

<div
	class="flex flex-col px-2 sm:px-4 py-2.5 items-center md:flex-row md:justify-between md:gap-x-16"
>
	<div>
		<p class="mt-6 mb-6 md:leading-8 sm:leading-6">
			Hi, I'm Matthew. I like programming, languages, music, travel, and literature. But here's
			what you probably want to know about me:
		</p>
		<ul class="list-disc list-inside space-y-1">
			<li>I graduated from UC Berkeley in 2022</li>
			<li>I worked at YouTube in the Bay Area from 2023 to 2025</li>
			<li>I've been working on authorization infrastructure at Google in NYC since 2025.</li>
		</ul>

		<br />
		You can find my resume
		<a
			class="text-cyan-400 hover:underline"
			target="_blank"
			href="https://drive.google.com/file/d/1txXqH0SRE6Xnr1kEOC1TpZPLZs1jmJgR/view?usp=sharing"
			>here</a
		>.
		<div class="mt-3 flex gap-1">
			{#each socialLinks as { label, href, color, path }}
				<a target="_blank" {href} aria-label={label}>
					<svg
						viewBox="0 0 64 64"
						width="36"
						height="36"
						class="rounded-full"
						fill-rule="evenodd"
					>
						<path fill={color} d={path} />
					</svg>
				</a>
			{/each}
		</div>
	</div>
	<div class="shrink-0">
		<img class="w-72 h-48" src="/capybara.webp" alt="Capybara avatar" loading="lazy" />
	</div>
</div>

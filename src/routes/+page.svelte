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
	class="flex flex-col px-2 sm:px-4 py-6 gap-8 md:flex-row md:items-center md:justify-between md:gap-x-16"
>
	<div class="min-w-0">
		<p class="text-gray-700 leading-relaxed">
			Hi, I'm Matthew. I like programming, languages, music, travel, and literature. But here's
			what you probably want to know about me:
		</p>

		<ul class="mt-4 list-disc list-inside space-y-1 text-gray-700">
			<li>I graduated from UC Berkeley in 2022</li>
			<li>I worked at YouTube in the Bay Area from 2023 to 2025</li>
			<li>I've been working on authorization infrastructure at Google in NYC since 2025.</li>
		</ul>

		<p class="mt-4 text-sm text-gray-600">
			You can find my resume
			<a
				class="text-sky-500 hover:underline"
				target="_blank"
				rel="noopener noreferrer"
				href="https://drive.google.com/file/d/1txXqH0SRE6Xnr1kEOC1TpZPLZs1jmJgR/view?usp=sharing"
				>here</a
			>.
		</p>

		<div class="mt-4 flex items-center gap-2">
			{#each socialLinks as { label, href, color, path }}
				<a
					target="_blank"
					rel="noopener noreferrer"
					{href}
					aria-label={label}
					class="transition-opacity hover:opacity-80"
				>
					<svg
						viewBox="0 0 64 64"
						width="34"
						height="34"
						class="rounded-full"
						fill-rule="evenodd"
					>
						<path fill={color} d={path} />
					</svg>
				</a>
			{/each}
			<a
				target="_blank"
				rel="noopener noreferrer"
				href="https://rateyourmusic.com/~blimeo"
				aria-label="Rate Your Music"
				class="transition-opacity hover:opacity-80"
			>
				<svg viewBox="0 0 143 143" width="34" height="34" class="rounded-full" fill="none">
					<path
						d="M142.174 71.4106C142.174 110.669 110.433 142.411 71.1738 142.411C31.915 142.411 0.173828 110.669 0.173828 71.4106C0.173828 32.1518 31.915 0.410645 71.1738 0.410645C110.433 0.410645 142.174 32.3606 142.174 71.4106Z"
						fill="#E6E4E5"
					/>
					<path
						d="M107.717 67.8609C117.323 68.4874 126.093 65.9815 132.776 63.058C131.94 56.7933 130.27 50.9463 127.764 45.5169C115.861 46.561 96.6492 47.1874 85.7904 42.8021C69.2934 35.911 58.4346 8.13754 38.3875 18.3699C20.6375 29.4375 8.94341 48.858 8.94341 71.4109C8.94341 77.258 9.77868 82.8962 11.2404 88.1168C21.0551 79.3462 41.7287 62.8492 60.314 57.8374C85.3728 51.1551 87.0434 66.608 107.717 67.8609Z"
						fill="url(#rym-grad-0)"
					/>
					<path
						d="M132.777 63.2667C126.095 66.1902 117.324 68.4872 107.718 68.0696C87.0447 66.8167 85.3742 51.1549 60.1065 58.0461C41.73 63.0579 21.0565 79.7637 11.033 88.3255C13.1212 95.4255 16.2536 102.108 20.6389 108.164C27.3212 102.525 35.4653 97.3049 44.4447 95.4255C70.13 89.996 70.13 108.372 91.8477 105.867C103.751 104.405 120.039 92.9196 132.359 82.8961C132.986 79.3461 133.404 75.5873 133.404 71.8284C133.404 68.6961 133.195 65.9814 132.777 63.2667Z"
						fill="url(#rym-grad-1)"
					/>
					<path
						d="M44.4443 95.2164C35.4649 97.0958 27.3208 102.316 20.6384 107.955C31.9149 123.616 50.2913 133.849 71.1737 133.849C101.871 133.849 127.138 111.713 132.359 82.687C120.038 92.7106 103.75 104.196 91.8472 105.658C70.1296 108.163 70.1296 89.5782 44.4443 95.2164Z"
						fill="url(#rym-grad-2)"
					/>
					<path
						d="M97.2771 83.1047C99.783 89.3694 97.4859 96.2606 91.6389 98.7665C86.0007 101.064 79.3184 97.9311 76.6037 91.8752C74.0978 85.6105 76.3948 78.7194 82.2419 76.2135C88.0889 73.7076 94.7712 76.84 97.2771 83.1047Z"
						fill="url(#rym-grad-3)"
					/>
					<defs>
						<linearGradient id="rym-grad-0" x1="70.8335" y1="57.9435" x2="70.8335" y2="17.9123" gradientUnits="userSpaceOnUse">
							<stop offset="0" stop-color="#88C6EB" />
							<stop offset="1" stop-color="#2392CC" />
						</linearGradient>
						<linearGradient id="rym-grad-1" x1="76.8285" y1="109.069" x2="70.589" y2="66.1666" gradientUnits="userSpaceOnUse">
							<stop offset="0" stop-color="#2383C6" />
							<stop offset="1" stop-color="#33519F" />
						</linearGradient>
						<linearGradient id="rym-grad-2" x1="76.5127" y1="128.007" x2="76.5127" y2="94.94" gradientUnits="userSpaceOnUse">
							<stop offset="0" stop-color="#1E4999" />
							<stop offset="1" stop-color="#1B3B6C" />
						</linearGradient>
						<linearGradient id="rym-grad-3" x1="88.7722" y1="102.59" x2="85.7469" y2="75.5277" gradientUnits="userSpaceOnUse">
							<stop offset="0" stop-color="#1E4999" />
							<stop offset="1" stop-color="#1B3B6C" />
						</linearGradient>
					</defs>
				</svg>
			</a>
		</div>
	</div>
	<div class="shrink-0">
		<img
			class="w-72 h-48 object-cover rounded-md ring-1 ring-black/10 shadow-sm"
			src="/capybara.webp"
			alt="Capybara avatar"
			loading="lazy"
		/>
	</div>
</div>

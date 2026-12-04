<script lang="ts">
	import { page } from '$app/state';

	const navItems = [
		{ label: 'About', href: '/' },
		{ label: 'Projects', href: '/projects' },
		{ label: 'Music', href: '/music' },
		{ label: 'Blog', href: '/blog' }
	];

	function isActive(href: string, pathname: string) {
		return href === '/' ? pathname === '/' : pathname.startsWith(href);
	}
</script>

<div
	class="flex flex-col px-2 sm:px-4 gap-y-2 pb-3 sm:pb-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-800"
>
	<a href="/">
		<div class="whitespace-nowrap text-xl font-semibold">♪ Matthew Ye</div>
	</a>
	<nav>
		<ul class="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium sm:gap-x-8">
			{#each navItems as item}
				<li class="hover:text-black">
					<a href={item.href} class:underline={isActive(item.href, page.url.pathname)}
						>{item.label}</a
					>
				</li>
			{/each}
		</ul>
	</nav>
</div>

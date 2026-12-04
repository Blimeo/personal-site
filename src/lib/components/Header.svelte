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
	class="flex flex-col px-4 gap-y-2 pb-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-800"
>
	<a href="/">
		<div class="self-center whitespace-nowrap text-xl font-semibold">♪ Matthew Ye</div>
	</a>
	<nav>
		<ul
			class="flex flex-col p-4 mt-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium"
		>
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

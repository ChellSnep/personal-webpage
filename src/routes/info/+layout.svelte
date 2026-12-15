<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import { posts } from '#lib/posts.ts';

	let { children }: LayoutProps = $props();

	const tabs = [
		{ href: '/info', name: 'info' },
		{ href: '/info/news', name: 'news' },
		{ href: '/info/git', name: 'git' }
	];
	const groups = [
		{
			name: 'take me back',
			links: [
				{ href: '/', name: 'homepage' }
			]
		},
		{ name: 'more news', links: tabs }
	];

	let title = $derived(tabs.find((t) => t.href === page.url.pathname)?.name ?? 'info');

	const lastDate = posts.map((p) => p.date).sort().at(-1);

	const lastUpdate = lastDate ? new Date(lastDate).toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC'}) : 'never';
</script>

<svelte:head>
	<title>{title} | snepzone</title>
</svelte:head>

<div class="THEWORDD">
	<main class="window">
		<header>
			<h1>✿ {title}</h1>
		</header>

		<div class="body">
			<div class="content">
				{@render children()}
			</div>

			<nav aria-label="navigation">
				<p class="nav-title">navigation</p>
				{#each groups as group (group.name)}
					<p class="group">♡ {group.name}</p>
					<ul>
						{#each group.links as link (link.href)}
							<li>
								<a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>{link.name}</a>
							</li>
						{/each}
					</ul>
				{/each}
			</nav>
		</div>

		<footer>
			<p>from my <a href="/rss.xml">rss feed</a>! Last update on: {lastUpdate} </p>
		</footer>
	</main>
</div>

<style>
	.THEWORDD {
		min-height: 100dvh;
		padding: 2rem 1rem;
		font-family: 'Determination Mono', var(--font);
		background:
			radial-gradient(#ffffff40 1px, transparent 1.5px) 0 0 / 4px 4px,
			linear-gradient(#7488b8, #b4c3e0 70%, #6f8a4e 70%, #435c30);
	}

	.window {
		--ink: #d3d9f2;
		--accent: #eccb8f;
		--pink: #efb2dc;
		--green: #a9d48c;
		--blue: #75bbe4;
		--slate: #474d65;
		max-width: 90rem;
		display: flex;
		flex-direction: column;
		min-height: calc(100dvh - 4rem);
		margin: 0 auto;
		color: var(--ink);
		background: var(--slate);
		border: 1px solid var(--ink);
		box-shadow: 6px 6px 0 #2b2f4266;
		overflow-wrap: anywhere;
	}

	header {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.25rem 1.5rem;
		padding: 0.4rem 1.25rem;
		background: var(--green);
		color: var(--slate);
	}

	footer {
		font-size: 1rem;
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		min-height: 2rem;
		padding: 0;
		margin: 0;
		gap: 0;
		background: var(--blue);
		color: var(--slate);
	}

	footer p {
		margin: 0;
	}

	h1 {
		margin: 0;
		font-size: 1.75rem;
		font-weight: normal;
	}

	/* page on the left, navigation on the right */
	.body {
		flex: 1;
		display: grid;
		grid-template-columns: minmax(0, 1fr) 16rem;
	}

	nav {
		border-left: 1px solid var(--ink);
	}

	nav p {
		margin: 0;
	}

	.nav-title {
		text-align: center;
		background: #c9a0e6;
		color: var(--slate);
		border-bottom: 1px solid var(--ink);
	}

	.group {
		padding: 1rem 0.75rem 0.25rem;
		color: #c9a0e6;
	}

	nav ul {
		margin: 0;
		padding: 0 0 0 2rem;
		list-style: none;
	}

	nav li::before {
		content: '» ';
	}

	nav a {
		color: var(--ink);
	}

	nav a:hover,
	nav a[aria-current] {
		color: var(--pink);
	}

	/* phones: navigation goes on top */
	@media (max-width: 42rem) {
		.body {
			grid-template-columns: minmax(0, 1fr);
			align-content: start;
		}

		nav {
			order: -1;
			padding-bottom: 0.75rem;
			border-left: 0;
			border-bottom: 1px solid var(--ink);
		}
	}

	.content {
		padding: 1.25rem clamp(1rem, 5vw, 2rem) 2rem;
	}

	.content :global(a) {
		color: var(--accent);
	}

	.content :global(a:hover) {
		color: var(--pink);
	}

	.content :global(h2) {
		margin: 1.5rem 0 0.75rem;
		font-size: 1.5rem;
		font-weight: normal;
		color: var(--pink);
		border-bottom: 1px dashed var(--pink);
	}

	.content :global(ul) {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.content :global(li)::before {
		content: '✦ ';
	}
</style>
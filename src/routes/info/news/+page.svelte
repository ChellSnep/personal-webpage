<script lang="ts">
	import { onMount } from 'svelte';
	import { posts } from '#lib/posts.ts';

	// opens the right post when someone arrives from the RSS feed
	onMount(() => {
		const post = document.getElementById(location.hash.slice(1));
		if (post instanceof HTMLDetailsElement) post.open = true;
	});
</script>

<p>from my <a href="/rss.xml">rss feed</a>!</p>

{#each posts as post (post.id)}
	<details id={post.id}>
		<summary>{post.date}: {post.title}</summary>
		<p>{post.text}</p>
	</details>
{/each}

<style>
	details {
		margin-bottom: 0.75rem;
	}

	summary {
		cursor: pointer;
	}

	summary::marker {
		color: var(--pink);
	}

	details p {
		margin: 0.5rem 0 1rem 1.5rem;
	}
</style>

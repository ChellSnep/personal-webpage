<script lang="ts">
	import { onMount } from 'svelte';

	const repo = 'ChellSnep/personal-webpage';

	type Commit = {
		sha: string;
		html_url: string;
		commit: { message: string; author: { date: string } };
	};

	let commits = $state<Commit[]>([]);
	let status = $state('loading commits...');

	onMount(async () => {
		try {
			const res = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=20`);
			if (!res.ok) throw new Error(String(res.status));
			commits = await res.json();
			status = commits.length ? '' : 'no commits yet';
		} catch {
			status = "couldn't load commits right now. try again later, or check the repo.";
		}
	});
</script>

<p>latest commits from the <a href="https://github.com/{repo}">github repo</a></p>

{#if status}
	<p>{status}</p>
{/if}

<ul>
	{#each commits as c (c.sha)}
		<li>
			<small>{c.commit.author.date.slice(0, 10)}</small>
			<a href={c.html_url}>{c.commit.message.split('\n')[0]}</a>
		</li>
	{/each}
</ul>

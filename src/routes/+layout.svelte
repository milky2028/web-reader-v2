<script lang="ts">
	import { resolve } from '$app/paths';
	import { progress as extractionProgress } from '#lib/stores/extraction.ts';
	import { failures } from '#lib/stores/failures.ts';
	import '../app.css';

	const { children } = $props();

	function preventDefault(event: DragEvent) {
		event.preventDefault();
		event.stopImmediatePropagation();
	}
</script>

<style>
	.failures {
		background: var(--surface);
		border-bottom: 1px solid var(--border);
	}

	.failures p {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin: 0;
		padding: 0.5rem 1rem;
	}

	progress {
		appearance: none;
		height: 5px;
		position: absolute;
		top: 0;
		width: 100vw;
		border: 1px solid var(--bg);
	}

	progress::-moz-progress-bar {
		background-color: var(--accent);
	}

	progress::-webkit-progress-value {
		background-color: var(--accent);
	}
</style>

<div><a href={resolve('/')}>Upload</a> <a href={resolve('/books')}>Books</a></div>

{#if $failures.length > 0}
	<div class="failures" role="alert">
		{#each $failures as failure (failure.id)}
			<p>
				<span><strong>{failure.name}</strong> couldn't be added: {failure.message}</span>
				<button onclick={() => failures.dismiss(failure.id)} aria-label="Dismiss">✕</button>
			</p>
		{/each}
	</div>
{/if}

<main draggable="false" ondragover={preventDefault} ondrop={preventDefault}>
	{@render children()}
</main>
{#if $extractionProgress.outOf}
	<progress
		value={$extractionProgress.current}
		max={$extractionProgress.outOf}
		aria-label="Adding books"
	></progress>
{/if}

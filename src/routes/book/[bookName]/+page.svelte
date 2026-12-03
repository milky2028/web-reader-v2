<script lang="ts">
	import { page } from '$app/state';
	import { books } from '$lib/stores/books';
	import { pages } from '$lib/stores/pages';

	const bookName = $derived(page.params.bookName ?? '');

	const renderablePages = $derived.by(() => {
		const book = $books.get(bookName);
		if (book) {
			return Promise.all(book.pages.map((pageName) => pages.getPage($books, bookName, pageName)));
		}

		return Promise.resolve([]);
	});
</script>

<svelte:head>
	<title>{bookName} - Comic Reader</title>
</svelte:head>

{#await renderablePages}
	<div>Loading...</div>
{:then bookPages}
	{#each bookPages as bookPage, i (i)}
		<a href="/book/{bookName}/page/{i}">
			<img src={bookPage} alt="" loading="lazy" width="200" />
		</a>
	{/each}
{/await}

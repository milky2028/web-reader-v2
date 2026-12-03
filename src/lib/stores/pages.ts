import { browser } from '$app/env';
import { createPage } from '#lib/createPage.ts';
import { waitForPage } from '#lib/stores/extraction.ts';
import { writable, get } from 'svelte/store';
import type { BookDetails } from './books';

function createPageStore() {
	const { subscribe, update } = writable(new Map<string, string>());

	// Every book stores its first page as 00000.jpg, so the cache is keyed by book too.
	const keyOf = (bookName: string, pageName: string) => `${bookName}\u0000${pageName}`;

	function add(key: string, url: string) {
		update(($pages) => {
			$pages.set(key, url);
			return $pages;
		});
	}

	async function getPage(
		$books: Map<string, BookDetails>,
		bookName: string,
		pageNameOrNumber: string | number
	) {
		const book = $books.get(bookName);
		if (browser && book) {
			const index =
				typeof pageNameOrNumber === 'number'
					? pageNameOrNumber
					: book.pages.indexOf(pageNameOrNumber);
			const pageName = book.pages[index];
			if (!pageName) {
				return '';
			}

			const key = keyOf(bookName, pageName);
			let url = get(pages).get(key);
			if (!url) {
				try {
					// The page may still be on its way out of the archive.
					await waitForPage(bookName, index);
					url = await createPage(`${book.path}/${pageName}`);
					add(key, url);
					return url;
				} catch {
					return '';
				}
			}

			return url;
		}

		return '';
	}

	return { subscribe, add, getPage };
}

export const pages = createPageStore();

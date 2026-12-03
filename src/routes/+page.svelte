<script lang="ts">
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';
	import { bookNameFromFileName, isArchiveFile } from '#lib/archive-paths.ts';
	import { extractBook } from '#lib/extractBook.ts';
	import { onMount } from 'svelte';

	const acceptedFileTypes = [
		// zip
		'.cbz',
		'.zip',
		'application/zip',
		'application/x-zip-compressed',
		'multipart/x-zip',
		// rar
		'.cbr',
		'application/vnd.rar',
		'application/x-rar-compressed',
		// both
		'application/octet-stream'
	];

	function onDragover(event: DragEvent) {
		event.preventDefault();

		if (event.dataTransfer) {
			event.dataTransfer.dropEffect = 'copy';
		}
	}

	function getFiles(event: DragEvent | (Event & { currentTarget: HTMLInputElement })) {
		const files =
			event instanceof DragEvent ? event.dataTransfer?.files : event.currentTarget.files;
		return Array.from(files ?? []).filter((file) => isArchiveFile(file.name));
	}

	async function onUpload(files: File[]) {
		await navigator.storage.persist();

		const extractions = files.map(async (file) => {
			const bookName = bookNameFromFileName(file.name);
			await extractBook({ bookName, file });

			return bookName;
		});

		const [bookName] = await Promise.all(extractions);
		if (files.length === 1) {
			goto(
				resolve('/book/[bookName]/page/[pageNumber]', { bookName: bookName, pageNumber: String(0) })
			);
		} else if (files.length > 0) {
			goto(resolve('/books'));
		}
	}

	onMount(() => {
		if ('launchQueue' in window) {
			window.launchQueue.setConsumer(async ({ files }) => {
				const fileData = await Promise.all(files.map((fileHandle) => fileHandle.getFile()));
				onUpload(fileData);
			});
		}
	});
</script>

<style>
	.container {
		position: absolute;
		display: grid;
		place-items: center;
		width: 100%;
		height: 100%;
	}

	.drop-zone {
		border-radius: 1rem;
		display: grid;
		place-items: center;
		border: 2px dashed var(--border);
		width: 50%;
		height: 50%;
	}
</style>

<svelte:head>
	<title>Comic Reader</title>
</svelte:head>

<div class="container">
	<div
		role="button"
		tabindex="0"
		ondragover={onDragover}
		ondrop={(event) => onUpload(getFiles(event))}
		class="drop-zone"
	>
		<input
			onchange={(event) => onUpload(getFiles(event))}
			type="file"
			accept={acceptedFileTypes.join()}
			multiple
		/>
	</div>
</div>

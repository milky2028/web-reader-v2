import { getHandle } from './getHandle.ts';

/**
 * Writes a file to OPFS, on the main thread or in a worker, and resolves only once it is on disk:
 * nothing reaches the file until close() commits it. write() queues the bytes, so don't change
 * the buffer until this resolves.
 */
export async function writeFile(path: string, data: Blob | Uint8Array) {
	const fileHandle = await getHandle(path, { create: true });
	const writable = await fileHandle.createWritable();
	try {
		await writable.write(data as Blob | Uint8Array<ArrayBuffer>);
		await writable.close();
	} catch (error) {
		await writable.abort().catch(() => undefined);
		throw error;
	}
}

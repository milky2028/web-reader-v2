import { fileToImage } from './fileToImage';
import { getFile } from './filesystem/getFile';

export async function createPage(path: string) {
	const file = await getFile(path);
	return fileToImage(file);
}

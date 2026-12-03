import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// Everything lives on-device (OPFS), so there is nothing to render on a server.
		// Static pages are prerendered and every other route falls back to the SPA shell
		// (served for all unknown paths via static/_redirects on Netlify).
		adapter: adapter({ fallback: '200.html' })
	}
};

export default config;

import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			experimental: {
				// Enable the new runtime for Svelte components, which is more efficient and supports new features.
				remoteFunctions: true
			},
			compilerOptions: {
				experimental: {
					// Enable the new runtime for Svelte components, which is more efficient and supports new features.
					async: true
				},
				// Enable runes mode for all files except those in node_modules. This allows for better performance and smaller bundle sizes by using runes for string literals.
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	]
});

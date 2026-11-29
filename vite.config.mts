import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
	base: '/GithubDeveloperBadge/',
	plugins: [react(), svgr()],
	resolve: {
		alias: {
			components: fileURLToPath(new URL('./src/components', import.meta.url)),
			utils: fileURLToPath(new URL('./src/utils', import.meta.url)),
		},
	},
});

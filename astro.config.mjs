// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// Drives canonical URLs and the sitemap. Change this and everything follows.
	site: 'https://dmitrydube.online',

	integrations: [sitemap()],

	// Self-hosted, subsetted, preloaded. No external font CDN at runtime.
	fonts: [
		// Headings only. A typewriter face carries the whole retro-analog read,
		// so it never appears at body size — see .plate in global.css.
		{
			name: 'Cutive Mono',
			cssVariable: '--font-display',
			provider: fontProviders.google(),
			weights: [400],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['Courier New', 'monospace'],
		},
		{
			name: 'IBM Plex Sans',
			cssVariable: '--font-body',
			provider: fontProviders.google(),
			weights: [400, 500, 600],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
		},
		{
			name: 'IBM Plex Mono',
			cssVariable: '--font-mono',
			provider: fontProviders.google(),
			weights: [400, 500],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'Menlo', 'Consolas', 'monospace'],
		},
	],
});

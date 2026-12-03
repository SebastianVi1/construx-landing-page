// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const site = 'https://construxmx.com';

// https://astro.build/config
export default defineConfig({
	site,
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en'],
		routing: { prefixDefaultLocale: false },
	},
	integrations: [
		sitemap({
			i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});

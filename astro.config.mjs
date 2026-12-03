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
			// The guide's slugs differ per language, so the integration cannot pair them itself.
			serialize(item) {
				const guide = [
					{ lang: 'es', url: `${site}/guia/` },
					{ lang: 'en', url: `${site}/en/guide/` },
				];
				return guide.some((g) => g.url === item.url) ? { ...item, links: guide } : item;
			},
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});

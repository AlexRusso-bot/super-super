import type { ManifestOptions } from 'vite-plugin-pwa'

const manifest: Partial<ManifestOptions> = {
	name: 'Super App Template',
	short_name: 'Super App',
	display: 'standalone',
	scope: '/',
	start_url: '/',
	theme_color: '#7764E8',
	background_color: '#171D34',
	description:
		'Super App is a modern web app template with built-in PWA support, modular architecture, and offline-first experience.',
	categories: ['utilities'],
	edge_side_panel: {
		preferred_width: 500,
	},
	icons: [
		{
			src: '/logo192.png',
			sizes: '192x192',
			type: 'image/png',
		},
		{
			src: '/logo256.png',
			sizes: '256x256',
			type: 'image/png',
		},
		{
			src: '/logo384.png',
			sizes: '384x384',
			type: 'image/png',
		},
		{
			src: '/logo512.png',
			sizes: '512x512',
			type: 'image/png',
		},
	],
}
export default manifest

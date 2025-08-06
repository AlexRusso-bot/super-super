/// <reference types="vitest" />
import { defineConfig } from 'vite'
import { federation } from '@module-federation/vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { qrcode } from 'vite-plugin-qrcode'
import manifest from './manifest'
import workbox from './workbox.config'
import basicSsl from '@vitejs/plugin-basic-ssl'
import tsconfigPaths from 'vite-tsconfig-paths'
import { lingui } from '@lingui/vite-plugin'
import checker from 'vite-plugin-checker'

const isDevHost = process.env.npm_lifecycle_event === 'dev:host'

const DEV_ENABLE_HTTPS = isDevHost // Enable HTTPS with npm run dev:host
const DEV_ENABLE_PWA = false // Enable to test PWA functionality in dev, but it may slow down HMR.

const mfConfig: any = {
	name: 'host',
	remotes: {
		remote: {
			entry: 'http://localhost:4001/custom-filename.js',
			type: 'module',
			name: 'remote', // Добавляем обязательное свойство name
		},
		alba: {
			type: 'module',
			entry: 'https://alba-template.apps.k8s.bpm.lanit/remoteEntry.js',
			name: 'alba', // обязательно
		},
		hurma: {
			entry: 'https://hurma-demo.bpm.lanit/remoteEntry.js',
			type: 'module',
			name: 'hurma', // Добавляем обязательное свойство name
		},
	},
	shared: ['react', 'react-dom'],
}

// https://vitejs.dev/config/
export default defineConfig({
	server: {
		port: 3001,
	},
	test: {
		globals: true,
	},
	plugins: [
		react({
			jsxImportSource: '@emotion/react',
			babel: {
				plugins: ['@emotion/babel-plugin', '@lingui/babel-plugin-lingui-macro'],
			},
		}),
		lingui(),
		tsconfigPaths(),
		DEV_ENABLE_HTTPS && basicSsl(),
		// Generate QR code for npm run dev:host
		qrcode({
			filter: url => url.startsWith('http://192.168.0.') || url.startsWith('https://192.168.0.'),
		}),
		// https://vite-pwa-org.netlify.app/
		VitePWA({
			manifest, // manifest.ts
			devOptions: {
				enabled: DEV_ENABLE_PWA,
				type: 'module',
			},
			registerType: 'prompt',
			workbox, // workbox.config.ts
			includeAssets: ['**/*', 'sw.js'],
		}),
		federation({
			...mfConfig,
		}),
		checker({
			typescript: true,
		}),
	],
	resolve: {
		extensions: ['.tsx', '.ts', '.jsx', '.js', '.json', '.mjs', '.mts'],
	},
})

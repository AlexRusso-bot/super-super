import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import externalize from 'vite-plugin-externalize-dependencies'
import tsconfigPaths from 'vite-tsconfig-paths'

import type { UserConfig } from 'vite'

const previewServer = {
	port: 3030,
	proxy: {
		'/timesheet': 'http://localhost:3032',
	},
} as const satisfies UserConfig['preview']

const external = ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client', 'telegram-web-app']

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react(), tsconfigPaths(), externalize({ externals: external })],
	esbuild: { jsxDev: false },
	build: {
		target: 'esnext',
		minify: false,
		modulePreload: { polyfill: false },
		rollupOptions: { external },
	},
	preview: previewServer,
})

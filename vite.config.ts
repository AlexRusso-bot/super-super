import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

import type { UserConfig } from 'vite'

const mode = process.env.NODE_ENV ? JSON.stringify(process.env.NODE_ENV) : 'production'

const previewServer = {
	port: 3030,
	proxy: {
		'/timesheet': 'http://localhost:3032',
	},
} as const satisfies UserConfig['preview']

// https://vitejs.dev/config/
export default defineConfig({
	mode,
	define: {
		'process.env.NODE_ENV': mode,
	},
	plugins: [react(), tsconfigPaths()],
	build: {
		target: 'esnext',
		minify: false,
		modulePreload: {
			polyfill: false,
		},
		rollupOptions: {
			external: ['react', 'react-dom/client'],
		},
	},
	preview: previewServer,
})

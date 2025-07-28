import type { LinguiConfig } from '@lingui/conf'

const config: LinguiConfig = {
	locales: ['en', 'ru'],
	catalogs: [
		{
			path: 'src/locales/{locale}',
			include: ['src'],
		},
	],
	compileNamespace: 'ts',
}

export default config

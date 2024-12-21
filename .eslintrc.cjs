module.exports = {
	parserOptions: {
		EXPERIMENTAL_useProjectService: true, // Find the tsconfig.json nearest to each source file
	},
	extends: ['@atomazing-org/eslint-config'],
	ignorePatterns: ['.eslintrc.cjs'],
	rules: {
		'import/no-unresolved': ['error', { ignore: ['telegram-web-app'] }],
	},
}

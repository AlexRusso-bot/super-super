import { useLingui } from '@lingui/react'
import LanguageIcon from '@mui/icons-material/LanguageRounded'
import { IconButton, Tooltip } from '@mui/material'

import { loadCatalog } from '@utils/i18n.ts'

export const LanguageToggle = () => {
	const { i18n: activeI18n } = useLingui()
	const currentLang = activeI18n.locale
	const nextLang = currentLang === 'en' ? 'ru' : 'en'
	const languageLabel = nextLang === 'ru' ? 'Русский' : 'English'

	const handleToggle = async () => {
		await loadCatalog(nextLang)
	}

	return (
		<Tooltip title={languageLabel}>
			<IconButton aria-label="Change language" onClick={handleToggle}>
				<LanguageIcon />
			</IconButton>
		</Tooltip>
	)
}

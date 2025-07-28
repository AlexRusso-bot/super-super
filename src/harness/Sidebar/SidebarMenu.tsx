import { i18n } from '@lingui/core'
import { Trans } from '@lingui/react/macro'
import InstallDesktopIcon from '@mui/icons-material/InstallDesktopRounded'
import InstallMobileIcon from '@mui/icons-material/InstallMobileRounded'
import LanguageIcon from '@mui/icons-material/LanguageRounded'
import IPhoneIcon from '@mui/icons-material/PhoneIphoneRounded'
import SettingsIcon from '@mui/icons-material/SettingsRounded'

import { usePwaInstall } from '@hooks'
import { closeModal, openModal, useAppDispatch, useAppSelector } from '@store'
import { systemInfo } from '@utils'

import { StyledMenuItem, SettingsMenuItem, ProfileOptionsBottom } from './components'

export const SidebarMenu = () => {
	const { showIosInstallPrompt, showDefaultInstallPrompt } = useAppSelector(state => state.pwa)
	const dispatch = useAppDispatch()
	const { handleInstall } = usePwaInstall()

	const currentLang = i18n.locale
	const nextLang = currentLang === 'en' ? 'ru' : 'en'
	const languageLabel = nextLang === 'ru' ? 'Русский' : 'English'

	const handleClick = () => {
		dispatch(closeModal())
	}

	return (
		<>
			{showDefaultInstallPrompt && (
				<StyledMenuItem onClick={handleInstall}>
					{systemInfo.os === 'Android' ? (
						<InstallMobileIcon />
					) : (
						<InstallDesktopIcon className="InstallDesktopRoundedIcon" />
					)}
					&nbsp; <Trans>Install App</Trans>
				</StyledMenuItem>
			)}

			{showIosInstallPrompt && (
				<StyledMenuItem
					onClick={() => {
						handleClick()
						handleInstall()
					}}
				>
					<IPhoneIcon /> &nbsp; <Trans>Install App</Trans>
				</StyledMenuItem>
			)}

			<StyledMenuItem
				onClick={() => {
					handleClick()
					i18n.activate(nextLang)
				}}
			>
				<LanguageIcon /> &nbsp; {languageLabel}
			</StyledMenuItem>

			<ProfileOptionsBottom>
				<SettingsMenuItem
					onClick={() => {
						handleClick()
						dispatch(openModal({ modalType: 'settingsModal' }))
					}}
				>
					<SettingsIcon className="SettingsRoundedIcon" color="inherit" /> &nbsp;{' '}
					<Trans>Settings</Trans>
				</SettingsMenuItem>
			</ProfileOptionsBottom>
		</>
	)
}

import InstallDesktopIcon from '@mui/icons-material/InstallDesktopRounded'
import InstallMobileIcon from '@mui/icons-material/InstallMobileRounded'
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
					&nbsp; Install App
				</StyledMenuItem>
			)}

			{showIosInstallPrompt && (
				<StyledMenuItem
					onClick={() => {
						handleClick()
						handleInstall()
					}}
				>
					<IPhoneIcon /> &nbsp; Install App
				</StyledMenuItem>
			)}

			<ProfileOptionsBottom>
				<SettingsMenuItem
					onClick={() => {
						handleClick()
						dispatch(openModal({ modalType: 'settingsModal' }))
					}}
				>
					<SettingsIcon className="SettingsRoundedIcon" color="inherit" /> &nbsp; Settings
				</SettingsMenuItem>
			</ProfileOptionsBottom>
		</>
	)
}

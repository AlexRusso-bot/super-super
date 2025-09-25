import SettingsIcon from '@mui/icons-material/Settings'
import { IconButton } from '@mui/material'

import { openModal, useAppDispatch } from '@store'

export const SettingsToggleButton = () => {
	const dispatch = useAppDispatch()

	return (
		<IconButton size="large" onClick={() => dispatch(openModal({ modalType: 'settingsModal' }))}>
			<SettingsIcon className="SettingsRoundedIcon" />
		</IconButton>
	)
}

import { useAppSelector, useAppDispatch, closeModal } from '@store'

import {
	LogoutModal,
	PwaSuccessInstalledModal,
	SettingsModal,
	ConfirmDelete,
	OpenRemoteApp,
} from './modals'

export const GlobalModals = () => {
	const { modalType, modalProps } = useAppSelector(state => state.modal)
	const dispatch = useAppDispatch()
	const handleClose = () => dispatch(closeModal())

	if (modalType === 'pwaSuccessModal') {
		return <PwaSuccessInstalledModal isOpen />
	}

	if (modalType === 'logoutModal') {
		return <LogoutModal open onClose={handleClose} />
	}

	if (modalType === 'settingsModal') {
		return <SettingsModal open onClose={handleClose} />
	}

	if (modalType === 'confirmDelete') {
		return <ConfirmDelete open onClose={handleClose} {...modalProps} />
	}

	if (modalType === 'remoteAppModal') {
		return <OpenRemoteApp open onClose={handleClose} {...modalProps} />
	}

	return null
}

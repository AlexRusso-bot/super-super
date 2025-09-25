import { useCallback } from 'react'

import { useAppSelector, useAppDispatch, closeModal } from '@store'

import { LogoutModal, PwaSuccessInstalledModal, OpenRemoteApp, SettingsModal } from './modals'

export const GlobalModals = () => {
	const { modalType, modalProps } = useAppSelector(state => state.modal)
	const dispatch = useAppDispatch()
	const handleClose = useCallback(() => dispatch(closeModal()), [dispatch])

	if (modalType === 'pwaSuccessModal') {
		return <PwaSuccessInstalledModal isOpen />
	}

	if (modalType === 'settingsModal') {
		return <SettingsModal open onClose={handleClose} />
	}

	if (modalType === 'logoutModal') {
		return <LogoutModal open onClose={handleClose} />
	}

	if (modalType === 'remoteAppModal' && modalProps?.appId) {
		return <OpenRemoteApp appId={modalProps.appId} open onClose={handleClose} />
	}

	return null
}

import { useCallback } from 'react'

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
	const handleClose = useCallback(() => dispatch(closeModal()), [dispatch])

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

	if (modalType === 'remoteAppModal' && modalProps?.appId) {
		return <OpenRemoteApp appId={modalProps.appId} open onClose={handleClose} />
	}

	return null
}

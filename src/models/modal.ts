export type ModalType =
	| 'pwaSuccessModal'
	| 'logoutModal'
	| 'settingsModal'
	| 'confirmDelete'
	| 'sidebar'
	| 'remoteAppModal'
	| null

export interface ModalState {
	modalType: ModalType
	// eslint-disable-next-line @typescript-eslint/no-explicit-any -- Can't type all props
	modalProps?: Record<string, any>
}

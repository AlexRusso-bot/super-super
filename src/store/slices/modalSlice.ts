import { createSlice } from '@reduxjs/toolkit'

import type { ModalState } from '@models'
import type { PayloadAction } from '@reduxjs/toolkit'

const initialState: ModalState = {
	modalType: null,
	modalProps: {},
}

export const modalSlice = createSlice({
	name: 'modal',
	initialState,
	reducers: {
		openModal(state, action: PayloadAction<ModalState>) {
			state.modalType = action.payload.modalType
			state.modalProps = action.payload.modalProps || {}
		},
		closeModal(state) {
			state.modalType = null
			state.modalProps = {}
		},
	},
})

export const { openModal, closeModal } = modalSlice.actions

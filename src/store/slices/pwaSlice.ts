import { createSlice } from '@reduxjs/toolkit'

import type { PayloadAction } from '@reduxjs/toolkit'

export interface BeforeInstallPromptEvent extends Event {
	prompt: () => Promise<void>
	userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

interface PwaState {
	deferredPrompt: BeforeInstallPromptEvent | null
	supportsPWA: boolean
	isAppInstalled: boolean
	showIosInstallPrompt: boolean
	showDefaultInstallPrompt: boolean
}

const initialState: PwaState = {
	deferredPrompt: null,
	supportsPWA: false,
	isAppInstalled: false,
	showIosInstallPrompt: false,
	showDefaultInstallPrompt: false,
}

export const pwaSlice = createSlice({
	name: 'pwa',
	initialState,
	reducers: {
		enablePWA(state) {
			state.supportsPWA = true
		},
		setInstalled(state, action: PayloadAction<boolean>) {
			state.isAppInstalled = action.payload
		},
		setDeferredPrompt(state, action: PayloadAction<BeforeInstallPromptEvent>) {
			state.deferredPrompt = action.payload
		},
		clearDeferredPrompt(state) {
			state.deferredPrompt = null
		},
		showIosInstallPrompt(state, action: PayloadAction<boolean>) {
			state.showIosInstallPrompt = action.payload
		},
		showDefaultInstallPrompt(state, action: PayloadAction<boolean>) {
			state.showDefaultInstallPrompt = action.payload
		},
	},
})

export const {
	enablePWA,
	setInstalled,
	setDeferredPrompt,
	clearDeferredPrompt,
	showIosInstallPrompt,
	showDefaultInstallPrompt,
} = pwaSlice.actions

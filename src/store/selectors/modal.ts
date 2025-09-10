import type { RootState } from '../store'

export const selectActiveModuleId = (state: RootState): string | null =>
	state.modal?.modalProps?.appId ?? null

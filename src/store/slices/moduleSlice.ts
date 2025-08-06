import { createSlice } from '@reduxjs/toolkit'

import type { ModuleName } from '@models'
import type { PayloadAction } from '@reduxjs/toolkit'

interface ModuleState {
	moduleType: null | ModuleName
}

const initialState: ModuleState = {
	moduleType: null,
}

export const moduleSlice = createSlice({
	name: 'module',
	initialState,
	reducers: {
		chengeModule(state, action: PayloadAction<ModuleState>) {
			state.moduleType = action.payload.moduleType
		},
	},
})

export const { chengeModule } = moduleSlice.actions

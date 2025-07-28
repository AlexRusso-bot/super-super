import { createContext, useContext } from 'react'
import { Box } from '@mui/material'

import type { ReactNode } from 'react'
import type React from 'react'

const TabGroupContext = createContext<{ name: string; value: number } | undefined>(undefined)

interface TabGroupProviderProps {
	name: string
	value: number
	children: ReactNode
}

export const TabGroupProvider: React.FC<TabGroupProviderProps> = ({ name, value, children }) => (
	<TabGroupContext.Provider value={{ name, value }}>{children}</TabGroupContext.Provider>
)

const useTabGroupContext = () => {
	const context = useContext(TabGroupContext)
	if (!context) {
		throw new Error('TabPanel must be used within a TabGroupProvider.')
	}
	return context
}

interface TabPanelProps extends React.HTMLAttributes<HTMLDivElement> {
	children?: ReactNode
	index: number
}

export const TabPanel = ({ children, index, ...other }: TabPanelProps) => {
	const { name, value } = useTabGroupContext()

	return (
		<div
			aria-labelledby={`${name}-tab-${index}`}
			hidden={value !== index}
			id={`${name}-tabpanel-${index}`}
			role="tabpanel"
			style={{ overflowX: 'hidden' }}
			{...other}
		>
			{value === index && <Box>{children}</Box>}
		</div>
	)
}

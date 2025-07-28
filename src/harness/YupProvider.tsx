import { memo } from 'react'
import { setLocale } from 'yup'

import type { ReactNode } from 'react'

interface Props {
	children: ReactNode
}

export const YupProvider = memo(({ children }: Props) => {
	const required = 'Необходимо заполнить'
	const number = 'Должно быть числом'

	setLocale({
		mixed: {
			required,
			notType: number,
		},
	})

	return children
})

YupProvider.displayName = 'YupProvider'

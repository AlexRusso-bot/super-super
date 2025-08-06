import { useEffect, useRef } from 'react'

import { modules } from '@constants'
import { useAppSelector } from '@store'

export const ModernModule1 = () => {
	const ref = useRef<HTMLDivElement | null>(null)
	const { moduleType } = useAppSelector(state => state.module)

	useEffect(() => {
		const mount = async () => {
			if (!moduleType) return

			const loadModule = modules[moduleType]
			if (loadModule) {
				const mod = await loadModule()
				if (ref.current) {
					mod.default(ref.current)
				}
			}
		}

		mount()
	}, [moduleType])

	return <div ref={ref} style={{ height: '100%' }} />
}

import { useEffect, useRef } from 'react'

export const ModernModule1 = () => {
	const ref = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		const mount = async () => {
			// @ts-expect-error TS2307: Cannot find module 'alba/mount'
			// eslint-disable-next-line import/no-unresolved -- не видит модуль
			const mod = await import('alba/mount')
			if (ref.current) {
				mod.default(ref.current)
			}
		}

		mount()
	}, [])

	return <div ref={ref} style={{ height: '100%' }} />
}

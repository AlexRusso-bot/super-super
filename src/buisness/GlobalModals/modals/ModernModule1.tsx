import { useEffect, useRef } from 'react'
import { loadRemote } from '@module-federation/enhanced/runtime'

interface Props {
	appId: string
}

export const ModernModule1 = ({ appId }: Props) => {
	const ref = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
		const mount = async () => {
			if (ref.current) {
				const module = await loadRemote(`${appId}/mount`)
				// @ts-expect-error TS18046: unknown
				module.default(ref.current)
			}
		}
		mount()
	}, [appId])

	return <div ref={ref} style={{ height: '100%' }} />
}

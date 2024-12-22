import { Telegram } from 'telegram-web-app'

import { DynamicModule } from '$utils'

const isDevRelease = import.meta.env.MODE === 'dev-release'
const path = isDevRelease ? '../src/index' : '/timesheet.js'

export const Layout = () => (
	<>
		<header>Header - Telegram - {Telegram?.WebApp?.version}</header>
		<DynamicModule path={path} />
	</>
)

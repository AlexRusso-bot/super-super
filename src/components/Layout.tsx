import { Telegram } from 'telegram-web-app'

import { DynamicModule } from '$utils'

export const Layout = () => (
	<>
		<header>Header - Telegram - {Telegram?.WebApp?.version}</header>
		<DynamicModule path="timesheet" />
	</>
)

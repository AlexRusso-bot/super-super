import { DynamicModule } from '$utils'

export const Layout = () => (
	<>
		<header>Header</header>
		<DynamicModule path="timesheet" />
	</>
)

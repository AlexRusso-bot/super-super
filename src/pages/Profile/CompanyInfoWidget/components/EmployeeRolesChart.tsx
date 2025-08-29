import { BarChart, Bar, ResponsiveContainer, XAxis, LabelList, Cell } from 'recharts'

interface Props {
	colors: string[]
	data: { name: string; count: number }[]
}

export const EmployeeRolesChart = ({ colors, data }: Props) => (
	<ResponsiveContainer height="100%" width="100%">
		<BarChart data={data} margin={{ top: 20 }}>
			<XAxis dataKey="name" />
			<Bar dataKey="count">
				{data.map((_, index) => (
					<Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
				))}
				<LabelList dataKey="count" position="top" />
			</Bar>
		</BarChart>
	</ResponsiveContainer>
)

EmployeeRolesChart.displayName = 'EmployeeRolesChart'

import { BarChart, Bar, ResponsiveContainer, XAxis, LabelList, Cell } from 'recharts'

const data = [
	{ name: 'Стажеры', count: 20 },
	{ name: 'Младшие', count: 40 },
	{ name: 'Средние', count: 60 },
	{ name: 'Старшие', count: 30 },
	{ name: 'Ведущие', count: 10 },
]

// Палитра цветов для каждой должности
const COLORS = ['#203959', '#0288d1', '#ff9500', '#ff3131', '#2e7d32']

export const EmployeeRolesChart = () => (
	<ResponsiveContainer height="100%" width="100%">
		<BarChart data={data} margin={{ top: 20 }}>
			<XAxis dataKey="name" />
			<Bar dataKey="count">
				{data.map((_, index) => (
					<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
				))}
				<LabelList dataKey="count" position="top" />
			</Bar>
		</BarChart>
	</ResponsiveContainer>
)

EmployeeRolesChart.displayName = 'EmployeeRolesChart'

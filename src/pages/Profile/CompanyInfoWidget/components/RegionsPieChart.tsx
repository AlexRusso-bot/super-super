import { Box, Typography } from '@mui/material'
import { Cell, PieChart, Pie, Tooltip } from 'recharts'

interface Props {
	colors: string[]
	data: { name: string; count: number }[]
}

export const RegionsPieChart = ({ colors, data }: Props) => {
	const filtered = data.filter(region => region.name !== 'Москва')
	const sorted = [...filtered].sort((a, b) => b.count - a.count)

	const topFive = sorted.slice(0, 5)

	const othersCount = sorted.slice(5).reduce((acc, cur) => acc + cur.count, 0)

	const chartData = othersCount > 0 ? [...topFive, { name: 'Прочие', count: othersCount }] : topFive

	return (
		<Box>
			<Typography variant="text_md_regular">В Москве работают: 201 сотрудник</Typography>
			<PieChart height={300} width={674}>
				<Pie
					cx={337}
					cy={150}
					data={chartData}
					dataKey="count"
					fill="#8884d8"
					innerRadius={90}
					label={({ name }) => name}
                    labelLine={false}
					// outerRadius={70}
					// paddingAngle={5}
				>
					{data.map((entry, index) => (
						<Cell key={`cell-${entry.name}`} fill={colors[index % colors.length]} />
					))}
				</Pie>
				<Tooltip />
			</PieChart>
		</Box>
	)
}

RegionsPieChart.displayName = 'RegionsPieChart'

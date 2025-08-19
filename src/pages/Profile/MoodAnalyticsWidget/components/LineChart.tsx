import { styled } from '@mui/material'
import {
	LineChart as LineChartLib,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Legend,
	ResponsiveContainer,
	Tooltip,
} from 'recharts'

import goodSmile from '@assets/smile/good-smile.svg'
import happySmile from '@assets/smile/happy-smile.svg'
import normalSmile from '@assets/smile/normal-smile.svg'
import sadSmile from '@assets/smile/sad-smile.svg'
import wickedSmile from '@assets/smile/wicked-smile.svg'

const data = [
	{
		name: 'Янв',
		myIndex: 100,
		teamIndex: 75,
	},
	{
		name: 'Фев',
		myIndex: 100,
		teamIndex: 50,
	},
	{
		name: 'Мар',
		myIndex: 100,
		teamIndex: 25,
	},
	{
		name: 'Апр',
		myIndex: 75,
		teamIndex: 100,
	},
	{
		name: 'Май',
		myIndex: 50,
		teamIndex: 50,
	},
	{
		name: 'Июнь',
		myIndex: 100,
		teamIndex: 75,
	},
	{
		name: 'Июль',
		myIndex: 100,
		teamIndex: 100,
	},
	{
		name: 'Авг',
		myIndex: 100,
		teamIndex: 75,
	},
	{
		name: 'Сент',
		myIndex: 25,
		teamIndex: 50,
	},
	{
		name: 'Окт',
		myIndex: 25,
		teamIndex: 50,
	},
	{
		name: 'Нояб',
		myIndex: 50,
		teamIndex: 75,
	},
	{
		name: 'Дек',
		myIndex: 100,
		teamIndex: 75,
	},
]

export const LineChart = () => {
	const icons: Record<number, string> = {
		0: wickedSmile,
		25: sadSmile,
		50: normalSmile,
		75: goodSmile,
		100: happySmile,
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const CustomTick = ({ x, y, payload }: any) => {
		const icon = icons[payload.value]

		return <Icon height={24} href={icon} width={24} x={x - 24} y={y - 14} />
	}

	const getTextByValue = (value: number) => {
		switch (value) {
			case 0: {
				return 'Нет сил 😟'
			}
			case 25: {
				return 'Плохо 😞'
			}
			case 50: {
				return 'Нормально 😐'
			}
			case 75: {
				return 'Хорошо 🙂'
			}
			case 100: {
				return 'Отлично 😃'
			}
			default: {
				return ''
			}
		}
	}

	return (
		<ResponsiveContainer height="100%" width="100%">
			<LineChartLib data={data} margin={{ top: 16, bottom: 8, right: 16 }}>
				<CartesianGrid
					fill="rgba(32, 57, 89, 1)"
					fillOpacity={0.1}
					horizontal={false}
					strokeDasharray="3 3"
				/>
				<XAxis dataKey="name" tickMargin={12} />
				<YAxis tick={<CustomTick />} tickLine={false} />
				<Legend wrapperStyle={{ bottom: -4 }} />
				<Tooltip formatter={(value: number, name: string) => [getTextByValue(value), name]} />
				<Line
					activeDot={{ r: 8 }}
					dataKey="myIndex"
					dot={false}
					name="Мой"
					stroke="#82ca9d"
					strokeWidth={3}
					type="monotone"
				/>
				<Line
					activeDot={{ r: 8 }}
					dataKey="teamIndex"
					dot={false}
					name="Компании"
					stroke="rgba(32, 57, 89, 1)"
					strokeWidth={3}
					type="monotone"
				/>
			</LineChartLib>
		</ResponsiveContainer>
	)
}

LineChart.displayName = 'LineChart'

const Icon = styled('image')`
	object-fit: contain;
	width: 28px;
	height: 28px;
`

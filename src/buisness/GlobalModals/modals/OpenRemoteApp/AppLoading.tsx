import { keyframes } from '@emotion/react'
import styled from '@emotion/styled'

import alba from '@assets/alba.png'
import clan from '@assets/clan.png'
import hurma from '@assets/hurma.png'
import pampa from '@assets/pampa.png'
import rooms from '@assets/rooms.png'
import timesheet from '@assets/timesheet.png'

const projectIcons = [
	{ img: alba, id: 'alba' },
	{ img: clan, id: 'clan' },
	{ img: hurma, id: 'hurma' },
	{ img: pampa, id: 'pampa' },
	{ img: rooms, id: 'rooms' },
	{ img: timesheet, id: 'timesheet' },
]

export const AppLoading = ({ appId }: { appId?: string }) => {
	const img = projectIcons.find(project => project.id === appId)?.img
	if (!img) return null

	return (
		<CenteredWrapper>
			<RotatingImage alt={`Loading ${appId}`} src={img} />
		</CenteredWrapper>
	)
}

// Анимация вращения
const rotate = keyframes`
	from {
		transform: rotate(0deg);
	}
	to {
		transform: rotate(360deg);
	}
`

// Центрирование по вертикали и горизонтали
const CenteredWrapper = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	height: 100%;
`

// Картинка с анимацией вращения
const RotatingImage = styled.img`
	width: 80px;
	height: 80px;
	animation: ${rotate} 2s linear infinite;
`

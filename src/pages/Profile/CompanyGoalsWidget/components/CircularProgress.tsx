import {
	alpha,
	Box,
	CircularProgress as CircularProgressMui,
	styled,
	Typography,
} from '@mui/material'

interface Props {
	value: number
}

export const CircularProgress = ({ value }: Props) => (
	<Container>
		<CircularProgressMui
			size={80}
			sx={{
				zIndex: 100,
			}}
			value={value}
			variant="determinate"
		/>
		<CircularProgressFull size={80} thickness={4} value={100} variant="determinate" />
		<Label>
			<Typography variant="text_xl_bold">10%</Typography>
		</Label>
	</Container>
)

const Container = styled(Box)`
	position: relative;
	display: inline-flex;
	height: fit-content;
`
const Label = styled(Box)`
	position: absolute;
	top: 0;
	left: 0;
	bottom: 0;
	right: 0;
	display: flex;
	align-items: center;
	justify-content: center;
`

const CircularProgressFull = styled(CircularProgressMui)`
	position: absolute;
	left: 0;
	color: ${({ theme }) => alpha(theme.palette.text.secondary, 0.15)};
`

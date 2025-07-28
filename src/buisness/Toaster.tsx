import { Toaster } from 'react-hot-toast'
import { useTheme } from '@emotion/react'
import styled from '@emotion/styled'
import { getFontColor, ColorPalette, useResponsiveDisplay } from '@atomazing-org/design-system'

export const CustomToaster = () => {
	const isMobile = useResponsiveDisplay()
	const theme = useTheme()
	return (
		<ToasterContainer>
			<Toaster
				containerStyle={{
					marginBottom: isMobile ? '96px' : '12px',
				}}
				gutter={12}
				position="top-center"
				reverseOrder={false}
				toastOptions={{
					position: 'bottom-center',
					duration: 4000,
					style: {
						padding: '14px 22px',
						borderRadius: '18px',
						fontSize: '17px',
						border: `2px solid ${theme.palette.primary.main}`,
						background: theme.darkMode ? '#141431e0' : '#ffffffe0',
						color: theme.darkMode ? ColorPalette.fontLight : ColorPalette.fontDark,
						WebkitBackdropFilter: 'blur(6px)',
						backdropFilter: 'blur(6px)',
					},
					success: {
						iconTheme: {
							primary: theme.palette.primary.main,
							secondary: getFontColor(theme.palette.primary.main),
						},
					},
					error: {
						iconTheme: {
							primary: ColorPalette.red,
							secondary: 'white',
						},
						style: {
							borderColor: ColorPalette.red,
						},
					},
				}}
			/>
		</ToasterContainer>
	)
}

const ToasterContainer = styled.div`
	@media print {
		display: none;
	}
`

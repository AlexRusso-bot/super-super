import { Link } from 'react-router-dom'

export const MenuLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
	const styles: React.CSSProperties = { borderRadius: '14px' }
	if (to.startsWith('/')) {
		return (
			<Link style={styles} to={to}>
				{children}
			</Link>
		)
	}
	// Render an anchor tag for external navigation
	return (
		<a href={to} rel="noreferrer" style={styles} target="_blank">
			{children}
		</a>
	)
}

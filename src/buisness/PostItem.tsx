import { memo } from 'react'
import styled from '@emotion/styled'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import { alpha, Box, IconButton } from '@mui/material'
import { fadeIn, getFontColor } from '@atomazing-org/design-system'

import type { Post } from '@models'

interface Props {
	post: Post
	onDelete: (post: Post) => void
}

export const PostItem = memo(({ post, onDelete }: Props) => (
	<PostContainer data-testid="post-container" id={String(post.id)}>
		<PostInfo translate="no">
			<PostHeader>
				<PostName>{post.title}</PostName>
				<StyledDeleteButton aria-label="delete" onClick={() => onDelete(post)}>
					<DeleteOutlineIcon />
				</StyledDeleteButton>
			</PostHeader>
			<PostDescription>{post.body}</PostDescription>
		</PostInfo>
	</PostContainer>
))

PostItem.displayName = 'PostItem'

const PostContainer = styled(Box)`
	display: flex;
	align-items: center;
	padding: 16px 16px 16px 20px;
	border-radius: ${({ theme }) => `${theme.shape.borderRadius}px`};
	margin-top: 12px;
	transition: 0.3s all !important;
	color: ${({ theme }) => getFontColor(theme.palette.primary.main)};
	background-color: ${({ theme }) => alpha(theme.palette.primary.main, 0.6)};
	border-left: 1px solid transparent;
	animation: ${fadeIn} 0.5s ease-in;

	@media (max-width: 768px) {
		padding: 14px 14px 14px 18px;
		margin-top: 10px;
	}

	@media print {
		break-inside: avoid;
		page-break-inside: avoid;
		background-color: #d62b2b;
		color: black;
		box-shadow: none;
		border: 2px solid black;
	}
`

const PostInfo = styled.div`
	display: flex;
	flex-direction: column;
	flex: 1;
`

const PostHeader = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
`

const PostName = styled.h3`
	font-size: 20px;
	margin: 0;
	word-break: break-word;
	white-space: pre-line;
	flex: 1;
`

const PostDescription = styled.div`
	margin: 0;
	font-size: 18px;
	word-break: break-word;
`

const StyledDeleteButton = styled(IconButton)`
	background-color: ${({ theme }) => theme.palette.error.main};
	margin-left: 8px;
`

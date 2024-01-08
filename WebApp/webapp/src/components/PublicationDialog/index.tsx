import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Link, List, ListItem, ListItemText } from "@mui/material";
import { Publication } from "../../models/Publication";
import CloseIcon from '@mui/icons-material/Close';

export interface IProps {
	current?: Publication;
	onCloseAction(): void;
}

export function PublicationDialog(props: IProps) {
	const { current, onCloseAction } = props;
	return current && <Dialog open={!!current} onClose={onCloseAction} transitionDuration={500}>
		<DialogTitle>
			{current?.name}
		</DialogTitle>
		<IconButton sx={{
			position: "absolute",
			right: 8,
			top: 8
		}} onClick={onCloseAction}>
			<CloseIcon />
		</IconButton>
		<DialogContent>
			<List>
				<ListItem sx={{ listStyleType: "disc" }}>
					<ListItemText sx={{ display: "list-item" }}>
						ID: {current?._id}
					</ListItemText>
				</ListItem>
				<ListItem sx={{ listStyleType: "disc" }}>
					<ListItemText sx={{ display: "list-item" }}>
						Website:
						<Link paddingLeft="6px">
							{current?.url}
						</Link>
					</ListItemText>
				</ListItem>
				{current?.description && <ListItem sx={{ listStyleType: "disc" }}>
					<ListItemText sx={{ display: "list-item" }}>
						Description: {current?.description}
					</ListItemText>
				</ListItem>}
				<ListItem sx={{ listStyleType: "disc" }}>
					<ListItemText sx={{ display: "list-item" }}>
						Articles count: {current?.articles.length}
					</ListItemText>
				</ListItem>
			</List>
		</DialogContent>
		<DialogActions>
			<Button>Edit</Button>
			<Button variant="contained" color="error">Delete</Button>
		</DialogActions>
	</Dialog>
}
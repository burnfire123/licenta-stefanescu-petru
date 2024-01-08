import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Link, List, ListItem, ListItemText } from "@mui/material";
import { Publication } from "../../models/Publication";
import CloseIcon from '@mui/icons-material/Close';
import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { deletePublicationThunk } from "../../store/publication.slice";

export interface IProps {
	current?: Publication;
	onCloseAction(): void;
}

function ConfirmDeletePublicationDialog(props: {
	open: boolean,
	setOpen(value: boolean): void,
	current?: Publication,
	handleDelete(id: string): void,
}) {
	const { open, setOpen, handleDelete, current } = props;
	
	function handleClose() {
		setOpen(false);
	}
	function handleConfirmButtonClick() {
		handleDelete(current!._id);
		setOpen(false);
	}

	return <Dialog open={open} onClose={handleClose}>
		<DialogTitle>Delete publication</DialogTitle>
		<DialogContent>Are you sure that you want to delete this publication?</DialogContent>
		<DialogActions>
			<Button onClick={handleClose}>Cancel</Button>
			<Button variant="contained" color="error" onClick={handleConfirmButtonClick}>Yes</Button>
		</DialogActions>
	</Dialog>
}

export function PublicationDialog(props: IProps) {
	const { current, onCloseAction } = props;
	const [isDeleteConfirmationOpen, setDeleteConfirmationOpen] = useState<boolean>(false);
	const dispatch = useDispatch<AppDispatch>();

	function handleDeleteButtonClick() {
		setDeleteConfirmationOpen(true);
	}

	return current ? <Dialog open={!!current} onClose={onCloseAction} transitionDuration={500}>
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
			<Button variant="contained" color="error" onClick={handleDeleteButtonClick}>Delete</Button>
		</DialogActions>
		<ConfirmDeletePublicationDialog
			open={isDeleteConfirmationOpen}
			setOpen={setDeleteConfirmationOpen}
			current={current}
			handleDelete={id => dispatch(deletePublicationThunk(id))}/>
	</Dialog> : <></>
}
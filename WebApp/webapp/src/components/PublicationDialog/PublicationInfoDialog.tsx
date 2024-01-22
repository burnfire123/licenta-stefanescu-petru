import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Link, List, ListItem, ListItemText } from "@mui/material";
import { IDialogProps } from "./IDialogProps";
import CloseIcon from '@mui/icons-material/Close';
import { ConfirmActionDialog } from "./ConfirmActionDialog";
import { useState } from "react";


export function PublicationInfoDialog(props: IDialogProps & { 
	deletePublicationFn(id: any): void,
	openEditDialog(): void;
}) {
	const { current, onCloseAction, deletePublicationFn, openEditDialog, mode } = props;
	const [isDeleteConfirmationOpen, setDeleteConfirmationOpen] = useState<boolean>(false);
	function handleDeleteButtonClick() {
		setDeleteConfirmationOpen(true);
	}
	return mode ? <Dialog open={mode==="info"} onClose={onCloseAction} transitionDuration={500}>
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
			<Button onClick={openEditDialog}>Edit</Button>
			<Button variant="contained" color="error" onClick={handleDeleteButtonClick}>Delete</Button>
		</DialogActions>
		<ConfirmActionDialog
			open={isDeleteConfirmationOpen}
			prompt="Are you sure you want to delete this publication?"
			setOpen={setDeleteConfirmationOpen}
			current={current}
			handleDelete={deletePublicationFn} />
	</Dialog> : <></>
}
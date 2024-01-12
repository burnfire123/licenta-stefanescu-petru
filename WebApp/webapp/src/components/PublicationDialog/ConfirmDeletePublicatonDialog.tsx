import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { Publication } from "../../models/Publication";

interface IProps {
	open: boolean,
	setOpen(value: boolean): void,
	current?: Publication,
	handleDelete(id: string): void,
}

export function ConfirmDeletePublicationDialog(props: IProps) {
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
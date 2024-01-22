import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { Publication } from "../../models/Publication";

interface IProps {
	open: boolean,
	setOpen(value: boolean): void,
	current?: Publication,
	handleDelete(id: string): void,
	prompt: string,
}

export function ConfirmActionDialog(props: IProps) {
	const { open, setOpen, handleDelete, current, prompt } = props;
	
	function handleClose() {
		setOpen(false);
	}
	function handleConfirmButtonClick() {
		handleDelete(current!._id);
		setOpen(false);
	}

	return <Dialog open={open} onClose={handleClose}>
		<DialogTitle>Confirm action</DialogTitle>
		<DialogContent>{prompt}</DialogContent>
		<DialogActions>
			<Button onClick={handleClose}>No</Button>
			<Button variant="contained" color="error" onClick={handleConfirmButtonClick}>Yes</Button>
		</DialogActions>
	</Dialog>
}
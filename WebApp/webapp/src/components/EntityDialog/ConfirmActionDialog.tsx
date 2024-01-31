import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";

interface IProps<TCurrent> {
	open: boolean,
	setOpen(value: boolean): void,
	current?: TCurrent,
	handleAction(data: TCurrent): void,
	prompt: string,
}

export function ConfirmActionDialog<TCurrent>(props: IProps<TCurrent>) {
	const { open, setOpen, handleAction, prompt, current } = props;
	
	function handleClose() {
		setOpen(false);
	}
	function handleConfirmButtonClick() {
		handleAction(current!);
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
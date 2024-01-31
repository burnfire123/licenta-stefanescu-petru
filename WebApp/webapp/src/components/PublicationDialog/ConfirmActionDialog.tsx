import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { PublicationDTO } from "../../models/Publication";
import { WithId } from "../../models/WithId";

interface IProps {
	open: boolean,
	setOpen(value: boolean): void,
	current?: string | PublicationDTO,
	handleAction(data: string | PublicationDTO | WithId<PublicationDTO>): void,
	prompt: string,
}

export function ConfirmActionDialog(props: IProps) {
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
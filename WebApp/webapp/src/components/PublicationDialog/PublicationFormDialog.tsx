import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import _ from "lodash";
import { DialogMode, IDialogProps } from "./IDialogProps";
import CloseIcon from '@mui/icons-material/Close';
import { useState } from "react";
import { ConfirmActionDialog } from "./ConfirmActionDialog";
import { PublicationDTO } from "../../models/Publication";


export function PublicationFormDialog(props: IDialogProps & {
	action(data: PublicationDTO): void;
	mode: DialogMode;
	goBackFn?(): void;
}) {
	const { current, mode, onCloseAction, goBackFn, action } = props;

	const actionName = _.upperFirst(mode);

	const [isConfirmationOpen, setConfirmationOpen] = useState(false);
	
	const [name, setName] = useState(current?.name ?? "");
	const [description, setDescription] = useState(current?.description ?? "");
	const [url, setUrl] = useState(current?.url ?? "");
	const [crawler, setCrawler] = useState(current?.publicationCrawler?.crawler?._id);

	function handleConfirmButtonClick() {
		setConfirmationOpen(true);
	}

	return mode ? <Dialog open={!!mode}>
		<DialogTitle>{actionName} publication</DialogTitle>
		<IconButton sx={{
			position: "absolute",
			right: 8,
			top: 8
		}} onClick={onCloseAction}>
			<CloseIcon />
		</IconButton>
		<DialogContent>
			<Box sx={{padding: "15px", flexDirection: "column", display: "flex", gap: "10px"}}>
				<TextField required label="Name" value={name ?? ""} onChange={e => setName(e.target.value)} />
				<TextField label="Description" value={description ?? ""} onChange={e => setDescription(e.target.value)}></TextField>
				<TextField required label="URL" value={url ?? ""} onChange={e => setUrl(e.target.value)}></TextField>
				<TextField required label="Crawler" value={crawler ?? ""} onChange={e => setCrawler(e.target.value)}></TextField>
			</Box>
		</DialogContent>
		<DialogActions>
			{goBackFn && <Button onClick={goBackFn}>Back</Button>}
			<Button variant="contained" onClick={handleConfirmButtonClick}>{actionName}</Button>
		</DialogActions>
		<ConfirmActionDialog
			open={isConfirmationOpen}
			prompt={`Are you sure you want to ${mode} this publication?`}
			setOpen={setConfirmationOpen}
			current={{
				id: current?._id,
				crawlerId: crawler!,
				name,
				url,
				description
			}}
			handleAction={action} />
	</Dialog> : <></>
}
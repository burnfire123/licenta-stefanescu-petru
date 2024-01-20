import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import _ from "lodash";
import { IDialogProps } from "./IDialogProps";
import CloseIcon from '@mui/icons-material/Close';
import { useState } from "react";


export function PublicationFormDialog(props: IDialogProps & {
	goBackFn(): void;
}) {
	const { current, mode, onCloseAction, goBackFn, action } = props;

	const actionName = _.upperFirst(mode);
	
	const [name, setName] = useState(current?.name ?? "");
	const [description, setDescription] = useState(current?.description ?? "");
	const [url, setUrl] = useState(current?.url ?? "");
	const [crawler, setCrawler] = useState(current?.publicationCrawler?.crawler?._id);

	function handleAction() {
		action?.({
			name,
			description,
			url,
			crawlerId: crawler!
		});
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
				<TextField label="Crawler" value={crawler ?? ""} onChange={e => setCrawler(e.target.value)}></TextField>
			</Box>
		</DialogContent>
		<DialogActions>
			<Button onClick={goBackFn}>Back</Button>
			<Button variant="contained" onClick={handleAction}>{actionName}</Button>
		</DialogActions>
	</Dialog> : <></>
}
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField } from "@mui/material";
import _ from "lodash";
import { DialogMode } from "./IDialogProps";
import CloseIcon from '@mui/icons-material/Close';
import { useState } from "react";
import { ConfirmActionDialog } from "./ConfirmActionDialog";
import { IFormDialogProps } from "./IFormDialogProps";
import { WithId } from "../../models/WithId";

type Field = {
	type: "plain",
	label: string,
	initialValue?: string,
	required?: boolean
}

export function FormDialog<TEntity, TEntityDTO extends object>(props: IFormDialogProps<WithId<TEntity>, WithId<TEntityDTO>> & {
	mode: DialogMode;
	fields: { [fieldName: string]: Field },
	entityName: string,
}) {
	const { current, mode, onCloseAction, goBackFn, action, entityName, fields, title } = props;

	const actionName = _.upperFirst(mode);

	const [isConfirmationOpen, setConfirmationOpen] = useState(false);
	const [inputState, setInputState] = useState<TEntityDTO>(Object.fromEntries(Object.entries(fields).map(([name, field]) => {
		return [name, current?.[name] ?? field.initialValue];
	})) as TEntityDTO);

	function handleConfirmButtonClick() {
		setConfirmationOpen(true);
	}

	function updateState(key: string, value: string) {
		if (!(key in inputState)) {
			throw new Error("Key not found!");
		}
		setInputState({
			...inputState,
			[key]: value
		});
	}

	function getState(key: string) {
		if (!(key in inputState)) {
			throw new Error("Key not found!");
		}
		return inputState[key];
	}

	return mode ? <Dialog open={!!mode}>
		<DialogTitle>{title ?? `${actionName} ${entityName}`}</DialogTitle>
		<IconButton sx={{
			position: "absolute",
			right: 8,
			top: 8
		}} onClick={onCloseAction}>
			<CloseIcon />
		</IconButton>
		<DialogContent>
			<Box sx={{ padding: "15px", flexDirection: "column", display: "flex", gap: "10px" }}>
				{
					Object.entries(fields).map(([name, { label, type, required }]) => {
						if (type === "plain") {
							return <TextField key={name} required={required} label={label} value={getState(name)} onChange={e => updateState(name, e.target.value)} />
						}
						return <>Unknown field type</>;
					})
				}
			</Box>
		</DialogContent>
		<DialogActions>
			{goBackFn && <Button onClick={goBackFn}>Back</Button>}
			<Button variant="contained" onClick={handleConfirmButtonClick}>{actionName}</Button>
		</DialogActions>
		<ConfirmActionDialog
			open={isConfirmationOpen}
			prompt={`Are you sure you want to ${mode} this ${entityName}?`}
			setOpen={setConfirmationOpen}
			current={{
				...inputState,
				id: current?._id
			}}
			handleAction={action} />
	</Dialog> : <></>
}
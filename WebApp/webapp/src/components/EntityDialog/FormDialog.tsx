import { Autocomplete, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, IconButton, Switch, TextField } from "@mui/material";
import _ from "lodash";
import { DialogMode } from "./IDialogProps";
import CloseIcon from '@mui/icons-material/Close';
import { useState } from "react";
import { ConfirmActionDialog } from "./ConfirmActionDialog";
import { IFormDialogProps } from "./IFormDialogProps";
import { WithId } from "../../models/WithId";

export type Field<TValue> = {
	required?: boolean,
	label: string,
	initialValue?: TValue,
} & ({
	type: "plain",
} | {
	type: "select",
	optionsComparator(first: TValue, second: TValue): boolean;
	labelFactory(option: TValue): string;
	options: TValue[];
	transformOption?<ReturnType>(option: TValue): ReturnType;
} | {
	type: "toggle",
});

export function FormDialog<TEntity, TEntityDTO extends object>(props: IFormDialogProps<WithId<TEntity>, WithId<TEntityDTO>> & {
	mode: DialogMode;
	fields: { [fieldName: string]: Field<unknown> },
	entityName: string,
}) {
	const { current, mode, onCloseAction, goBackFn, action, entityName, fields, title } = props;

	const actionName = _.upperFirst(mode);

	const [isConfirmationOpen, setConfirmationOpen] = useState(false);
	const [inputState, setInputState] = useState<TEntityDTO>(Object.fromEntries(Object.entries(fields).map(([name, field]) => {
		return [name, current?.[name as keyof TEntity] ?? field.initialValue ?? ""];
	})) as TEntityDTO);

	function handleConfirmButtonClick() {
		setConfirmationOpen(true);
	}

	function updateState<TValue>(key: string, value: TValue) {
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
		return inputState[key as keyof TEntityDTO];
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
					Object.entries(fields).map(([name, field]) => {
						const { label, type, required, initialValue } = field;
						if (type === "plain") {
							return <TextField
								key={name}
								required={required}
								label={label}
								value={getState(name)}
								onChange={e => updateState(name, e.target.value)}
							/>
						} else if (type === "select") {
							const { optionsComparator, options, labelFactory, transformOption } = field;
							return <Autocomplete
								key={name}
								getOptionLabel={labelFactory}
								isOptionEqualToValue={optionsComparator}
								renderInput={params => <TextField {...params} required={required} label={label} />}
								options={options}
								defaultValue={initialValue}
								onChange={(_event, value) => updateState(name, transformOption ? transformOption(value) : value)}
							/>
						} else if (type === "toggle") {
							return <FormControlLabel
								key={name}
								onChange={(_event, checked) => updateState(name, checked)}
								required={required}
								labelPlacement="start"
								label={label}
								control={<Switch checked={(getState(name) ?? initialValue) as boolean} />}
							/>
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
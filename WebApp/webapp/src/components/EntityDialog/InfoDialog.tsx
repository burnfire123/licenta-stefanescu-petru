import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Link, List, ListItem, ListItemText } from "@mui/material";
import { IDialogProps } from "./IDialogProps";
import CloseIcon from '@mui/icons-material/Close';
import { ConfirmActionDialog } from "./ConfirmActionDialog";
import { useState } from "react";
import { DIALOG_TRANSITION_DURATION_MS } from "../../constants";
import { WithId } from "../../models/WithId";

export type Field = { name: string, value?: string } & ({
	type: "plain",
} | {
	type: "link",
	url?: string
});

export function InfoDialog<TEntity>(props: IDialogProps<WithId<TEntity>> & {
	deleteFn?(id: any): void,
	openEditDialog(): void;
	fields: Array<Field>;
	entityName: string;
}) {
	const { current, onCloseAction, deleteFn, openEditDialog, title, fields, entityName } = props;
	const [isConfirmationOpen, setConfirmationOpen] = useState<boolean>(false);
	function handleDeleteButtonClick() {
		setConfirmationOpen(true);
	}
	return current ? <Dialog open={!!current} onClose={onCloseAction} transitionDuration={+DIALOG_TRANSITION_DURATION_MS}>
		<DialogTitle>
			{title}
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
				{fields.map(field => {
					const { type, name, value } = field;
					if (type === "plain") {
						return <ListItem key={name} sx={{ listStyleType: "disc" }}>
							<ListItemText sx={{ display: "list-item" }}>
								{name}: {value}
							</ListItemText>
						</ListItem>
					} else if (type === "link") {
						const { url } = field;
						return <ListItem key={name} sx={{ listStyleType: "disc" }}>
							<ListItemText sx={{ display: "list-item" }}>
								{name}:
								<Link href={url} paddingLeft="6px">
									{value ?? url}
								</Link>
							</ListItemText>
						</ListItem>
					}
					return <>Unknown field type</>
				})}
			</List>
		</DialogContent>
		<DialogActions>
			<Button onClick={openEditDialog}>Edit</Button>
			{deleteFn && <Button variant="contained" color="error" onClick={handleDeleteButtonClick}>Delete</Button>}
		</DialogActions>
		{
			deleteFn && <ConfirmActionDialog
				open={isConfirmationOpen}
				prompt={`Are you sure you want to delete this ${entityName}?`}
				setOpen={setConfirmationOpen}
				current={current?._id}
				handleAction={deleteFn} />
		}
	</Dialog> : <></>
}
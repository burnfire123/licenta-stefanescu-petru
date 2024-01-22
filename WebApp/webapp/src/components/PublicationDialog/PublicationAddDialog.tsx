import { IDialogProps } from "./IDialogProps";
import { PublicationDTO } from "../../models/Publication";
import { PublicationFormDialog } from "./PublicationFormDialog";


export function PublicationAddDialog(props: IDialogProps & {
	createFn(data: PublicationDTO): void;
}) {
	const { onCloseAction, createFn } = props;

	return <PublicationFormDialog onCloseAction={onCloseAction} mode={"add"} action={createFn}/>
}
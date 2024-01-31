import { Publication, PublicationDTO } from "../../models/Publication";
import { IDialogProps } from "../EntityDialog/IDialogProps";
import { PublicationFormDialog } from "./PublicationFormDialog";


export function PublicationAddDialog(props: IDialogProps<Publication> & {
	createFn(data: PublicationDTO): void;
}) {
	const { onCloseAction, createFn } = props;

	return <PublicationFormDialog onCloseAction={onCloseAction} mode={"add"} action={createFn}/>
}
import { Publication, PublicationDTO } from "../../models/Publication";
import { IFormDialogProps } from "../EntityDialog/IFormDialogProps";
import { PublicationFormDialog } from "./PublicationFormDialog";


export function PublicationAddDialog(props: IFormDialogProps<Publication, PublicationDTO>) {
	const { onCloseAction, action, relatedEntities } = props;

	return <PublicationFormDialog onCloseAction={onCloseAction} mode={"add"} action={action} relatedEntities={relatedEntities} />
}
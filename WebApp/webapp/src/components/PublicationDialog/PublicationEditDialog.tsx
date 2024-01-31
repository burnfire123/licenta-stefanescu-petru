import { Publication, PublicationDTO } from "../../models/Publication";
import { PublicationFormDialog } from "./PublicationFormDialog";
import { WithId } from "../../models/WithId";
import { IFormDialogProps } from "../EntityDialog/IFormDialogProps";


export function PublicationEditDialog(props: IFormDialogProps<Publication, WithId<PublicationDTO>>) {
	const { onCloseAction, goBackFn, action, current, relatedEntities } = props;

	return <PublicationFormDialog current={current} onCloseAction={onCloseAction} mode={"edit"} goBackFn={goBackFn} action={action} relatedEntities={relatedEntities} />
}
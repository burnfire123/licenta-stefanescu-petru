import { Publication, PublicationDTO } from "../../models/Publication";
import { PublicationFormDialog } from "./PublicationFormDialog";
import { WithId } from "../../models/WithId";
import { IDialogProps } from "../EntityDialog/IDialogProps";


export function PublicationEditDialog(props: IDialogProps<Publication> & {
	goBackFn(): void;
	updateFn(data: WithId<PublicationDTO>): void;
}) {
	const { onCloseAction, goBackFn, updateFn, current } = props;

	return <PublicationFormDialog current={current} onCloseAction={onCloseAction} mode={"edit"} goBackFn={goBackFn} action={updateFn}/>
}
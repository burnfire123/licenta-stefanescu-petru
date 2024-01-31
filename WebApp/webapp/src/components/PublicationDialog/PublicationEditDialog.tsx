import { IDialogProps } from "./IDialogProps";
import { PublicationDTO } from "../../models/Publication";
import { PublicationFormDialog } from "./PublicationFormDialog";
import { WithId } from "../../models/WithId";


export function PublicationEditDialog(props: IDialogProps & {
	goBackFn(): void;
	updateFn(data: WithId<PublicationDTO>): void;
}) {
	const { onCloseAction, goBackFn, updateFn, current } = props;

	return <PublicationFormDialog current={current} onCloseAction={onCloseAction} mode={"edit"} goBackFn={goBackFn} action={updateFn}/>
}
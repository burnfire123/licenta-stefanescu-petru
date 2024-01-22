import { IDialogProps } from "./IDialogProps";
import { PublicationDTO } from "../../models/Publication";
import { PublicationFormDialog } from "./PublicationFormDialog";


export function PublicationEditDialog(props: IDialogProps & {
	goBackFn(): void;
	updateFn(data: PublicationDTO): void;
}) {
	const { onCloseAction, goBackFn, updateFn, current } = props;

	return <PublicationFormDialog current={current} onCloseAction={onCloseAction} mode={"edit"} goBackFn={goBackFn} action={updateFn}/>
}
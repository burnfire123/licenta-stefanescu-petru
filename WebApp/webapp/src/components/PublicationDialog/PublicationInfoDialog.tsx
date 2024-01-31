import { InfoDialog } from "../EntityDialog/InfoDialog";
import { Publication } from "../../models/Publication";
import { IDialogProps } from "../EntityDialog/IDialogProps";


export function PublicationInfoDialog(props: IDialogProps<Publication> & { 
	deleteFn(id: any): void,
	openEditDialog(): void;
}) {
	const { deleteFn, openEditDialog, current, onCloseAction } = props;
	return <InfoDialog<Publication>
		current={current}
		deleteFn={deleteFn}
		openEditDialog={openEditDialog}
		onCloseAction={onCloseAction}
		title={current?.name}
		fields={[
			{
				type: "plain",
				name: "ID",
				value: current?._id
			},
			{
				type: "link",
				name: "Website",
				value: current?.url
			},
			{
				type: "plain",
				name: "Description",
				value: current?.description
			},
			{
				type: "plain",
				name: "Articles count",
				value: current?.articles.length.toString()
			}
		]}
		entityName={"publication"} />
}
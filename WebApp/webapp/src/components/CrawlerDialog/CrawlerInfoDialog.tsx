import { InfoDialog } from "../EntityDialog/InfoDialog";
import { IDialogProps } from "../EntityDialog/IDialogProps";
import { Crawler } from "../../models/Crawler";


export function CrawlerInfoDialog(props: IDialogProps<Crawler> & { 
	deleteFn(id: any): void,
	openEditDialog(): void;
}) {
	const { deleteFn, openEditDialog, current, onCloseAction } = props;
	return <InfoDialog<Crawler>
		current={current}
		deleteFn={deleteFn}
		openEditDialog={openEditDialog}
		onCloseAction={onCloseAction}
		title={current?.id}
		fields={[
			{
				type: "plain",
				name: "ID",
				value: current?._id
			},
			{
				type: "plain",
				name: "Type",
				value: current?.type
			},
		]}
		entityName={"crawler"} />
}
import _ from "lodash";
import { DialogMode, IDialogProps } from "./IDialogProps";
import { PublicationDTO } from "../../models/Publication";
import { FormDialog } from "../EntityDialog/FormDialog";


export function PublicationFormDialog(props: IDialogProps & {
	action(data: PublicationDTO): void;
	mode: DialogMode;
	goBackFn?(): void;
}) {
	const { current, mode, onCloseAction, goBackFn, action } = props;
	return <FormDialog current={current} onCloseAction={onCloseAction} goBackFn={goBackFn} action={action} entityName={"publication"} mode={mode} fields={{
		name: {
			label: "Name",
			type: "plain",
			required: true
		},
		description: {
			label: "Description",
			type: "plain",
		},
		url: {
			label: "URL",
			type: "plain",
			required: true,
		},
		crawlerId: {
			label: "Crawler",
			type: "plain",
			initialValue: current?.publicationCrawler?.crawler?._id,
			required: true
		}
	}} />
}
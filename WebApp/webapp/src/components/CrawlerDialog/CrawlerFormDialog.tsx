import { Crawler, CrawlerDTO } from "../../models/Crawler";
import { FormDialog } from "../EntityDialog/FormDialog";
import { DialogMode } from "../EntityDialog/IDialogProps";
import { IFormDialogProps } from "../EntityDialog/IFormDialogProps";


export function CrawlerFormDialog(props: IFormDialogProps<Crawler, CrawlerDTO> & {
	mode: DialogMode;
}) {
	const { current, mode, onCloseAction, goBackFn, action } = props;
	return <FormDialog current={current} onCloseAction={onCloseAction} goBackFn={goBackFn} action={action} entityName={"crawler"} mode={mode} fields={{
		type: {
			label: "Type",
			type: "plain",
			required: true
		},
	}} />
}
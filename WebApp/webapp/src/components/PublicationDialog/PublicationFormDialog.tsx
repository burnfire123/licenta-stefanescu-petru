import _ from "lodash";
import { Publication, PublicationDTO } from "../../models/Publication";
import { FormDialog } from "../EntityDialog/FormDialog";
import { DialogMode } from "../EntityDialog/IDialogProps";
import { IFormDialogProps } from "../EntityDialog/IFormDialogProps";


export function PublicationFormDialog(props: IFormDialogProps<Publication, PublicationDTO> & {
	mode: DialogMode;
}) {
	const { current, mode, onCloseAction, goBackFn, action, relatedEntities } = props;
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
			type: "select",
			initialValue: current?.publicationCrawler?.crawler,
			optionsComparator: function (first, second) {
				return first._id === second._id;
			},
			labelFactory: function (option) {
				return `[${option.active ? "ACTIVE" : "DISABLED"}] ${option?._id}`;
			},
			transformOption(option) {
				return option?._id;
			},
			options: relatedEntities?.crawler || [],
			required: true
		}
	}} />
}
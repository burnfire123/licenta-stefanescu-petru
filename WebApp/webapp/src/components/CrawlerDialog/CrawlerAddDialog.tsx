import { Crawler, CrawlerDTO } from "../../models/Crawler";
import { IFormDialogProps } from "../EntityDialog/IFormDialogProps";
import { CrawlerFormDialog } from "./CrawlerFormDialog";


export function CrawlerAddDialog(props: IFormDialogProps<Crawler, CrawlerDTO>) {
	const { onCloseAction, action, relatedEntities } = props;

	return <CrawlerFormDialog onCloseAction={onCloseAction} mode={"add"} action={action} relatedEntities={relatedEntities} />
}
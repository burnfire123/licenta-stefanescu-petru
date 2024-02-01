import { CrawlerFormDialog } from "./CrawlerFormDialog";
import { WithId } from "../../models/WithId";
import { IFormDialogProps } from "../EntityDialog/IFormDialogProps";
import { Crawler, CrawlerDTO } from "../../models/Crawler";


export function CrawlerEditDialog(props: IFormDialogProps<Crawler, WithId<CrawlerDTO>>) {
	const { onCloseAction, goBackFn, action, current, relatedEntities } = props;

	return <CrawlerFormDialog current={current} onCloseAction={onCloseAction} mode={"edit"} goBackFn={goBackFn} action={action} relatedEntities={relatedEntities} />
}
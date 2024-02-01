import { Crawler, CrawlerDTO } from "../../models/Crawler";
import crawlerSlice, { thunks as crawlerThunks } from "../../store/crawler.slice";
import { ThunksObject } from "../../store/slicefactory";
import { createEntityDialogs } from "../EntityDialog";


export function CrawlerDialog() {
	const Dialog = createEntityDialogs<Crawler, CrawlerDTO, ThunksObject>({
		sliceName: "crawler",
		thunks: crawlerThunks,
		slice: crawlerSlice,
		entityName: "crawler",
		relatedEntities: {},
		infoDialogFields: current => ([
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
		]),
		formDialogFields: current => ({
			type: {
				label: "Type",
				type: "plain",
				required: true
			},
		})
	});

	return <Dialog />
}
import { Crawler, CrawlerDTO } from "../../models/Crawler";
import { getUserFullname } from "../../models/User";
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
			{
				type: "plain",
				name: "Active",
				value: current?.active ? "✅" : "❌"
			},
			{
				type: "plain",
				name: "Publications found",
				value: current?.publicationCrawlers?.length.toString()
			},
			{
				type: "plain",
				name: "Created by",
				value: current?.user && getUserFullname(current.user)
			}
		]),
		formDialogFields: current => ({
			type: {
				label: "Type",
				type: "plain",
				required: true
			},
			active: {
				label: "Active",
				type: "toggle",
				required: true,
				initialValue: true
			}
		})
	});

	return <Dialog />
}
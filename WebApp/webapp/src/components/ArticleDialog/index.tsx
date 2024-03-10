import { createEntityDialogs } from "../EntityDialog";
import articleSlice, { thunks as articleThunks } from "../../store/article.slice";
import { Article } from "../../models/Article";

export function ArticleDialog() {
	const Dialog = createEntityDialogs({
		sliceName: "article",
		thunks: articleThunks,
		slice: articleSlice,
		entityName: "article",
		relatedEntities: {},
		infoDialogFields: (current?: Article) => [
			{
				name: "ID",
				type: "plain",
				value: current?._id
			},
			{
				name: "Title",
				type: "plain",
				value: current?.name
			},
			{
				name: "Link",
				type: "link",
				url: current?.url
			},
			{
				name: "Description",
				type: "plain",
				value: current?.description
			},
			{
				name: "Published by",
				type: "link",
				url: `/publications/${current?.publication?._id}`,
				value: current?.publication?.name
			}
		],
		formDialogFields: (current?: Article) => ({

		})
	});

	return <Dialog />
}
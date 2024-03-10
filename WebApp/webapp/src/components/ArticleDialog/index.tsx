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
		infoDialogFields: (current?: Article) => [],
		formDialogFields: (current?: Article) => ({

		})
	});

	return <Dialog />
}
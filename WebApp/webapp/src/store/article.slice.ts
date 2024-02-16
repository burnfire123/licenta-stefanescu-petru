import ArticleService from "../services/article";
import { sliceFactory } from "./slicefactory";

const { thunks, slice } = sliceFactory({
	entityName: "article",
	defaultActions: {
		create: ArticleService.create.bind(ArticleService),
		update: ArticleService.update.bind(ArticleService),
		delete: ArticleService.delete.bind(ArticleService),
		findById: ArticleService.findById.bind(ArticleService),
		getAll: ArticleService.getAll.bind(ArticleService)
	}
});

export { thunks };
export default slice;
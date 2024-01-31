import CrawlerService from "../services/crawler";
import { sliceFactory } from "./slicefactory";

const { slice, thunks } = sliceFactory({
	entityName: "crawler",
	defaultActions: {
		create: CrawlerService.create.bind(CrawlerService),
		update: CrawlerService.update.bind(CrawlerService),
		delete: CrawlerService.delete.bind(CrawlerService),
		findById: CrawlerService.findById.bind(CrawlerService),
		getAll: CrawlerService.getAll.bind(CrawlerService)
	}
});

export { thunks };
export default slice;
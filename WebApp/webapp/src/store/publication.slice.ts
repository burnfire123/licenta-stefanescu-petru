import PublicationService from "../services/publication/PublicationService";
import { sliceFactory } from "./slicefactory";

const { slice, thunks } = sliceFactory({
	entityName: "publication",
	defaultActions: {
		create: PublicationService.create.bind(PublicationService),
		update: PublicationService.update.bind(PublicationService),
		delete: PublicationService.delete.bind(PublicationService),
		findById: PublicationService.findById.bind(PublicationService),
		getAll: PublicationService.getAll.bind(PublicationService)
	}
});

export { thunks };
export default slice;
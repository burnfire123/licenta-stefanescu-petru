import LearnerService from "../services/learner";
import { sliceFactory } from "./slicefactory";

const { slice, thunks } = sliceFactory({
	entityName: "learner",
	defaultActions: {
		create: LearnerService.create.bind(LearnerService),
		update: LearnerService.update.bind(LearnerService),
		delete: LearnerService.delete.bind(LearnerService),
		findById: LearnerService.findById.bind(LearnerService),
		getAll: LearnerService.getAll.bind(LearnerService),
	}
});

export { thunks };
export default slice;
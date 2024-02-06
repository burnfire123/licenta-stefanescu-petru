import { Learner, LearnerDTO } from "../../models/Learner";
import { ThunksObject } from "../../store/slicefactory";
import { createEntityDialogs } from "../EntityDialog"
import learnerSlice, { thunks as learnerThunks} from "../../store/learner.slice"

export function LearnerDialog() {
	const Dialog = createEntityDialogs<Learner, LearnerDTO, ThunksObject<Learner, LearnerDTO>>({
		sliceName: "learner",
		thunks: learnerThunks,
		slice: learnerSlice,
		entityName: "",
		relatedEntities: {},
		infoDialogFields: (current) => [

		],
		formDialogFields: current => ({

		})
	});
	return <Dialog />
}
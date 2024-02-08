import { Learner, LearnerDTO } from "../../models/Learner";
import { ThunksObject } from "../../store/slicefactory";
import { createEntityDialogs } from "../EntityDialog"
import learnerSlice, { thunks as learnerThunks } from "../../store/learner.slice"
import { getUserFullname } from "../../models/User";
import { ROUTE_NAMES } from "../../constants";

export function LearnerDialog() {
	const Dialog = createEntityDialogs<Learner, LearnerDTO, ThunksObject<Learner, LearnerDTO>>({
		sliceName: "learner",
		thunks: learnerThunks,
		slice: learnerSlice,
		entityName: "learner",
		relatedEntities: {},
		infoDialogFields: (current) => [
			{
				type: "plain",
				name: "ID",
				value: current?._id
			},
			{
				type: "plain",
				name: "Active",
				value: current?.active ? "✅" : "❌"
			},
			{
				type: "plain",
				name: "Status",
				value: current?.status
			},
			{
				type: "link",
				name: "Created by",
				value: current?.user && getUserFullname(current.user),
				url: `${ROUTE_NAMES.users}/${current?.user._id}`
			}
		],
		formDialogFields: current => ({
			active: {
				label: "Active",
				type: "toggle",
				required: true,
				initialValue: current?.active ?? true
			},
		})
	});
	return <Dialog />
}
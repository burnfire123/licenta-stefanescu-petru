import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/joischemas/currentUser.joischema";

export const learnerJoiSchema = Joi.object({
	id: idJoiSchema,
	active: Joi.bool().optional(),
	currentUser: currentUserSchema,
	status: Joi.string()
		.optional()
		.valid(
			"offline",
			"idle",
			"waiting_train_data",
			"training",
			"finding_targets",
		),
	configs: Joi.object().pattern(
		Joi.string().required(),
		Joi.any().required(),
	),
});

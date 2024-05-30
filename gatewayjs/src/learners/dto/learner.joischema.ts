import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const learnerJoiSchema = Joi.object({
	id: idJoiSchema,
	active: Joi.bool().optional(),
	currentUser: Joi.any().required(),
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

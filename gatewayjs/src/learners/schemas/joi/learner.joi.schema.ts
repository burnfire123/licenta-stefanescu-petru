import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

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

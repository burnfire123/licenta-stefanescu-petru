import Joi from "joi";

export const learnerJoiSchema = Joi.object({
	active: Joi.bool().optional(),
	currentUser: Joi.any(),
	status: Joi.string()
		.optional()
		.valid(
			"offline",
			"idle",
			"waiting_train_data",
			"training",
			"finding_targets",
		),
	configs: Joi.array()
		.items(
			Joi.object({
				name: Joi.string().required().min(1),
				value: Joi.any().required(),
			}),
		)
		.optional(),
});

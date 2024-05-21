import { LearnerStatus } from "@/models/Learner";
import Joi from "joi";

export const joiSchema = Joi.object({
	active: Joi.bool().optional(),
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
export type CreateLearnerDto = {
	active?: boolean;
	status?: LearnerStatus;
	configs?: object;
}
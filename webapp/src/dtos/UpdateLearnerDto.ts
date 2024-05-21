import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";
import { LearnerStatus } from "@/models/Learner";

export const joiSchema = Joi.object({
	id: idJoiSchema,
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
export type UpdateLearnerDto = {
	id: string;
	active?: boolean;
	userId: string;
	status?: LearnerStatus;
	configs?: object;
}
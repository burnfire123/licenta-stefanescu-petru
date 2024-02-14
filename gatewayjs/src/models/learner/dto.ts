import Joi from "joi";
import { LearnerConfig, LearnerStatus } from ".";

export class LearnerDTO {
	active?: boolean;
	userId: string;
	status?: LearnerStatus;
	configs?: LearnerConfig[];
}

export const learnerJoiSchema = Joi.object({
	active: Joi.bool().optional(),
	userId: Joi.string().required().hex().length(24),
	status: Joi.string().optional().valid(["offline", "idle", "waiting_train_data", "training", "finding_targets"]),
	configs: Joi.array().items(Joi.object({
		name: Joi.string().required().min(1),
		value: Joi.any().required()
	})).optional()
});

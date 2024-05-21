import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	id: idJoiSchema,
	currentUser: Joi.any().required(),
	type: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	configs: Joi.array().items(
		Joi.object({
			name: Joi.string().required().min(1),
			value: Joi.any().required(),
		}),
	),
});
export type UpdateCrawlerDto = {
	id: string;
	type: string;
	active?: boolean;
	configs?: object;
}
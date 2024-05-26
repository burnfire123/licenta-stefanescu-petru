import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	id: idJoiSchema,
	type: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	configs: Joi.object().pattern(
		Joi.string().required(),
		Joi.any().required(),
	),
});
export type UpdateCrawlerDto = {
	id: string;
	type: string;
	active?: boolean;
	configs?: object;
}
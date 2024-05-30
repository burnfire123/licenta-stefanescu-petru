import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	id: idJoiSchema,
	active: Joi.bool().optional(),
	configs: Joi.object().pattern(
		Joi.string().required(),
		Joi.any().required(),
	),
});
export type UpdateLearnerDto = {
	id: string;
	active?: boolean;
	configs?: object;
}
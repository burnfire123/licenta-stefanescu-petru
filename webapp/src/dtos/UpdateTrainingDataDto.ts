import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	id: idJoiSchema,
	articleId: idJoiSchema.required(),
	paragraph: Joi.string().min(1).required(),
	labels: Joi.string().required(),
});
export type UpdateTrainingDataDto = {
	id: string;
	articleId: string;
	paragraph: string;
	labels: { [key: string]: number };
}
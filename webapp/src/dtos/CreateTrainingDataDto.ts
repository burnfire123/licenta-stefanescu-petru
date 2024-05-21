import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	articleId: idJoiSchema.required(),
	paragraph: Joi.string().min(1).required(),
	labels: Joi.object().pattern(/^/, Joi.number()).min(1).required(),
});
export type CreateTrainingDataDto = {
	articleId: string;
	paragraph: string;
	labels: { [key: string]: number };
}
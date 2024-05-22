import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	title: Joi.string().required().min(1),
	description: Joi.string().optional().allow(''),
	url: Joi.string().uri().required(),
	content: Joi.string().min(1).required(),
	publicationId: idJoiSchema.required(),
});
export type CreateArticleDto = {
	name: string;
	description?: string;
	url: string;
	content: string;
	publicationId: string;
}
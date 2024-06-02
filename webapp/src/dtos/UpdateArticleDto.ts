import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	id: Joi.string().uuid().required(),
	title: Joi.string().required().min(1),
	description: Joi.string().optional().allow(''),
	url: Joi.string().uri().required(),
	content: Joi.string().min(1).required(),
	publicationId: idJoiSchema.required(),
});
export type UpdateArticleDto = {
	id: string;
	name: string;
	description?: string;
	url: string;
	content: string;
	publicationId: string;
}
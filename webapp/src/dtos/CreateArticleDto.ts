import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	title: Joi.string().required(),
	description: Joi.string().optional().allow(''),
	url: Joi.string().uri().required(),
	imageUrl: Joi.string().uri().optional().allow(''),
	crawlerId: idJoiSchema.required(),
});
export type CreateArticleDto = {
	name: string;
	description?: string;
	url: string;
	content: string;
	publicationId: string;
}
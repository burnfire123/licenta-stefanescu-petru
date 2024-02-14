import Joi from "joi";

export class ArticleDTO {
	name: string;
	description?: string;
	url: string;
	content: string[];
	publicationId: string;
}

export const articleJoiSchema = Joi.object({
	name: Joi.string().required().min(1),
	description: Joi.string().optional(),
	url: Joi.string().uri().required(),
	content: Joi.array().items(Joi.string()).min(1).required(),
	publicationId: Joi.string().length(24).hex().required()
});

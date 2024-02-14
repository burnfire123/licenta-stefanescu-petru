import Joi from "joi";
import { idJoiSchema } from "src/src/utils/validation/id.joischema";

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
	publicationId: idJoiSchema.required()
});

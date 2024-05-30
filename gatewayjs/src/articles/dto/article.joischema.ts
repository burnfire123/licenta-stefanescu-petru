import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const articleJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().required().min(1),
	description: Joi.string().optional().allow(''),
	url: Joi.string().uri().required(),
	content: Joi.string().min(1).required(),
	publicationId: idJoiSchema.required(),
	currentUser: Joi.any().required(),
});

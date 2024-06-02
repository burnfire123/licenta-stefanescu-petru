import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const publicationJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).required(),
	description: Joi.string().allow('').optional(),
	url: Joi.string().uri().required(),
	imageUrl: Joi.string().uri().optional().allow(''),
	crawlerId: idJoiSchema,
	currentUser: currentUserSchema,
});

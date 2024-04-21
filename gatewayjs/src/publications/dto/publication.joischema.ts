import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const publicationJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).required(),
	description: Joi.string().min(1).optional(),
	url: Joi.string().uri().required(),
	crawlerId: idJoiSchema,
	currentUser: Joi.object(),
});

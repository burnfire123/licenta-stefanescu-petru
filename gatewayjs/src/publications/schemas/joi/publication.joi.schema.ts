import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const publicationJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).required(),
	description: Joi.string().allow('').optional(),
	url: Joi.string().uri().required(),
	imageUrl: Joi.string().uri().optional().allow(''),
	crawlerId: idJoiSchema,
	currentUser: currentUserSchema,
});

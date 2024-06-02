import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const targetJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).required(),
	type: Joi.string().min(1).required(),
	data: Joi.any().optional(),
	aliases: Joi.array().items(Joi.string()).min(1).optional(),
	currentUser: currentUserSchema,
});

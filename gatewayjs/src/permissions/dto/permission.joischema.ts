import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const permissionJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	currentUserSchema
});

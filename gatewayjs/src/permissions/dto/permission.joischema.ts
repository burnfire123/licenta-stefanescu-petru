import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const permissionJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	currentUser: Joi.any().required(),
});

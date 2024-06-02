import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const roleJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().required().min(1),
	active: Joi.bool().optional(),
	currentUser: currentUserSchema,
});

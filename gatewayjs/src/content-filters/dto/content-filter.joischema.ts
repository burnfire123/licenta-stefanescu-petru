import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const contentFilterJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).optional(),
	type: Joi.string().valid("exact", "regex"),
	value: Joi.string().min(1).required(),
	matchAction: Joi.string().valid("reject", "delete"),
	currentUser: currentUserSchema,
});

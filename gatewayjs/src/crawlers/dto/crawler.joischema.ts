import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const crawlerJoiSchema = Joi.object({
	id: idJoiSchema,
	currentUser: currentUserSchema,
	type: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	configs: Joi.object().pattern(
		Joi.string().required(),
		Joi.any().required(),
	),
});

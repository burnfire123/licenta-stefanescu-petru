import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const roleJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().required().min(1),
	active: Joi.bool().optional(),
	currentUser: Joi.any().required(),
});

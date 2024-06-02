import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const trainDataJoiSchema = Joi.object({
	id: idJoiSchema,
	articleId: idJoiSchema.required(),
	paragraph: Joi.string().min(1).required(),
	labels: Joi.object().pattern(/^/, Joi.number()).min(1).required(),
	currentUser: currentUserSchema
});

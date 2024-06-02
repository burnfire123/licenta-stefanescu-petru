import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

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

import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const targetJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).required(),
	type: Joi.string().min(1).required(),
	data: Joi.any().optional(),
	aliases: Joi.array().items(Joi.string()).min(1).optional(),
	currentUser: currentUserSchema,
});

import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const permissionJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	currentUserSchema
});

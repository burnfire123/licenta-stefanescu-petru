import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const roleJoiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().required().min(1),
	active: Joi.bool().optional(),
	currentUser: currentUserSchema,
});

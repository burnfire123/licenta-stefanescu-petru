import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const applyFilterJoiSchema = Joi.object({
	ruleId: idJoiSchema.required(),
	currentUser: currentUserSchema,
});
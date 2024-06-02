import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const rejectedContentJoiSchema = Joi.object({
	content: Joi.string().min(1).required(),
	articleId: idJoiSchema.required(),
	rejectionRuleId: idJoiSchema.required(),
	currentUser: currentUserSchema,
});

import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const rejectedContentJoiSchema = Joi.object({
	content: Joi.string().min(1).required(),
	articleId: idJoiSchema.required(),
	rejectionRuleId: idJoiSchema.required(),
	currentUser: currentUserSchema,
});

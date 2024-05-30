import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const rejectedContentJoiSchema = Joi.object({
	content: Joi.string().min(1).required(),
	articleId: idJoiSchema.required(),
	rejectionRuleId: idJoiSchema.required(),
	currentUser: Joi.any().required(),
});

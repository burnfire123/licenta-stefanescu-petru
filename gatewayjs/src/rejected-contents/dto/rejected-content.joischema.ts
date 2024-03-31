import Joi from "joi";
import { idJoiSchema } from "src/src/generics/joischemas/id.joischema";

export const rejectedContentJoiSchema = Joi.object({
	content: Joi.string().min(1).required(),
	articleId: idJoiSchema.required(),
	rejectionRuleId: idJoiSchema.required(),
});
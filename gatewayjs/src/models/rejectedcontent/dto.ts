import Joi from "joi";
import { idJoiSchema } from "src/src/utils/validation/id.joischema";

export class RejectedContentDTO {
	content: string;
	articleId: string;
	rejectionRuleId: string;
}

export const rejectedContentJoiSchema = Joi.object({
	content: Joi.string().min(1).required(),
	articleId: idJoiSchema.required(),
	rejectionRuleId: idJoiSchema.required()
});

import Joi from "joi";

export class RejectedContentDTO {
	content: string;
	articleId: string;
	rejectionRuleId: string;
}

export const rejectedContentJoiSchema = Joi.object({
	content: Joi.string().min(1).required(),
	articleId: Joi.string().hex().length(24).required(),
	rejectionRuleId: Joi.string().hex().length(24).required()
});

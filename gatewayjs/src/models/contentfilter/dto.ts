import Joi from "joi";
import { ContentFilterRuleMatchAction, ContentFilterRuleType } from ".";

export class ContentFilterRuleDTO {
	name?: string;
	type: ContentFilterRuleType;
	value: string;
	matchAction: ContentFilterRuleMatchAction;
}

export const contentFilterRuleJoiSchema = Joi.object({
	name: Joi.string().min(1).optional(),
	type: Joi.string().valid(["exact", "regex"]),
	value: Joi.string().min(1).required(),
	matchAction: Joi.string().valid(["reject", "delete"])
});

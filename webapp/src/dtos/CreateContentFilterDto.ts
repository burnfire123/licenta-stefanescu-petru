import Joi from "joi";
import { ContentFilterMatchAction, ContentFilterType } from "@/models/ContentFilter";

export const joiSchema = Joi.object({
	name: Joi.string().min(1).optional(),
	type: Joi.string().valid("exact", "regex"),
	value: Joi.string().min(1).required(),
	matchAction: Joi.string().valid("reject", "delete"),
});
export type CreateContentFilterDto = {
	name?: string;
	type: ContentFilterType;
	value: string;
	matchAction: ContentFilterMatchAction;
}
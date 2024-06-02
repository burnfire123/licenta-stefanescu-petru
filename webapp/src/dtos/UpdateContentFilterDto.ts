import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";
import { ContentFilterMatchAction, ContentFilterType } from "@/models/ContentFilter";

export const joiSchema = Joi.object({
	id: idJoiSchema,
	name: Joi.string().min(1).optional(),
	type: Joi.string().valid("exact", "regex"),
	value: Joi.string().min(1).required(),
	matchAction: Joi.string().valid("reject", "delete"),
});
export type UpdateContentFilterDto = {
	id: string;
	name?: string;
	type: ContentFilterType;
	value: string;
	matchAction: ContentFilterMatchAction;
}
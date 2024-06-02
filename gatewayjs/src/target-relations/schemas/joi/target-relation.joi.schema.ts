import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const targetRelationJoiSchema = Joi.object({
	id: idJoiSchema,
	targetAId: idJoiSchema.required(),
	targetBId: idJoiSchema.required(),
	kind: Joi.string().valid("parent", "child").required(),
	data: Joi.any().optional(),
	currentUser: currentUserSchema,
});

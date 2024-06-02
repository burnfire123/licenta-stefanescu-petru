import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export const targetRelationJoiSchema = Joi.object({
	id: idJoiSchema,
	targetAId: idJoiSchema.required(),
	targetBId: idJoiSchema.required(),
	kind: Joi.string().valid("parent", "child").required(),
	data: Joi.any().optional(),
	currentUser: currentUserSchema,
});

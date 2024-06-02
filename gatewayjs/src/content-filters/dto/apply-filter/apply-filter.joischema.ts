import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../../generics/schemas/joischemas/currentUser.joischema";

export const applyFilterJoiSchema = Joi.object({
	ruleId: idJoiSchema.required(),
	currentUser: currentUserSchema,
});
import Joi from "joi";
import { idJoiSchema } from "../../../generics/joischemas/id.joischema";
import { currentUserSchema } from "../../../generics/joischemas/currentUser.joischema";

export const applyFilterJoiSchema = Joi.object({
	ruleId: idJoiSchema.required(),
	currentUser: currentUserSchema,
});
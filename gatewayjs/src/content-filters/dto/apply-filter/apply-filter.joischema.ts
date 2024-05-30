import Joi from "joi";
import { idJoiSchema } from "../../../generics/joischemas/id.joischema";

export const applyFilterJoiSchema = Joi.object({
	ruleId: idJoiSchema.required(),
	currentUser: Joi.any().required(),
});
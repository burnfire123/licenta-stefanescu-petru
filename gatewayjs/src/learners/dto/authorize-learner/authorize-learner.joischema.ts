import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../../generics/schemas/joischemas/currentUser.joischema";

export const authorizeLearnerJoiSchema = Joi.object({
	token: Joi.string().required(),
	learnerId: idJoiSchema.required(),
	currentUser: currentUserSchema,
})
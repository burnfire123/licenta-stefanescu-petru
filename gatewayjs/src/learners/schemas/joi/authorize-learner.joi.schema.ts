import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";

export const authorizeLearnerJoiSchema = Joi.object({
	token: Joi.string().required(),
	learnerId: idJoiSchema.required(),
	currentUser: currentUserSchema,
})
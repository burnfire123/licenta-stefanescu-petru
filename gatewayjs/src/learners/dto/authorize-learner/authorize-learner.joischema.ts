import Joi from "joi";
import { idJoiSchema } from "../../../generics/joischemas/id.joischema";

export const authorizeLearnerJoiSchema = Joi.object({
	token: Joi.string().required(),
	learnerId: idJoiSchema.required(),
	currentUser: Joi.any().required(),
})
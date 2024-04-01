import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const registerUserJoiSchema = Joi.object({
	firstName: Joi.string().min(1).required(),
	lastName: Joi.string().min(1).required(),
	username: Joi.string().min(5).required(),
	password: Joi.string().min(1).required(),
	roleId: idJoiSchema.required(),
});
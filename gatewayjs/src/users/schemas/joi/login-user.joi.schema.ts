import Joi from "joi";

export const loginUserJoiSchema = Joi.object({
	username: Joi.string().min(1).required(),
	password: Joi.string().min(1).required(),
});

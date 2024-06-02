import Joi from "joi";

export const joiSchema = Joi.object({
	username: Joi.string().required(),
	password: Joi.string().required(),
});
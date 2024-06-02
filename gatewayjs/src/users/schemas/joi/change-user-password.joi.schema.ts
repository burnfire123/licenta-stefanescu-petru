import Joi from "joi";

export const changeUserPasswordJoiSchema = Joi.object({
	username: Joi.string().min(1).required(),
	oldPassword: Joi.string().min(1).required(),
	newPassword: Joi.string().min(1).required(),
});

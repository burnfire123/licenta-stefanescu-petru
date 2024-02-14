import Joi from "joi";

export class RegisterUserDTO {
	firstName: string;
	lastName: string;
	username: string;
	password: string;
	roleId: string;
}

export const registerUserJoiSchema = Joi.object({
	firstName: Joi.string().min(1).required(),
	lastName: Joi.string().min(1).required(),
	username: Joi.string().min(5).required(),
	password: Joi.string().min(1).required(),
	roleId: Joi.string().hex().length(24).required(),
});

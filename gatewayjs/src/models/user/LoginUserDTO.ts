import Joi from "joi";

export class LoginUserDTO {
	username: string;
	password: string;
}

export const loginUserJoiSchema = Joi.object({
	username: Joi.string().min(1).required(),
	password: Joi.string().min(1).required(),
});

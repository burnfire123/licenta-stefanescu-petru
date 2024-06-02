import Joi from "joi";
import { idJoiSchema } from "../../../generics/schemas/joischemas/id.joischema";
import { UserStatus } from "../../entities/user-status.entity";

export const registerUserJoiSchema = Joi.object({
	firstName: Joi.string().min(1).required(),
	lastName: Joi.string().min(1).required(),
	username: Joi.string().min(5).required(),
	password: Joi.string().min(1).required(),
	status: Joi.string().allow([UserStatus.active, UserStatus.disabled]).optional(),
	roleId: idJoiSchema.required(),
});

import Joi from "joi";

export class RoleDTO {
	active?: boolean;
	name: string;
}

export const roleJoiSchema = Joi.object({
	name: Joi.string().required().min(1),
	active: Joi.bool().optional()
});

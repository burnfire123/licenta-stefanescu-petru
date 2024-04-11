import Joi from "joi";

export const permissionJoiSchema = Joi.object({
	name: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
});

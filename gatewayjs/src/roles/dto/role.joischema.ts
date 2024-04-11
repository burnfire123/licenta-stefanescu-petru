import Joi from "joi";

export const roleJoiSchema = Joi.object({
	name: Joi.string().required().min(1),
	active: Joi.bool().optional(),
});

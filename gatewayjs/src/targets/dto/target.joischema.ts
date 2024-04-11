import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const targetJoiSchema = Joi.object({
	name: Joi.string().min(1).required(),
	type: Joi.string().min(1).required(),
	data: Joi.any().optional(),
	aliases: Joi.array().items(Joi.string()).min(1).optional(),
	relations: Joi.array().items(
		Joi.object({
			otherId: idJoiSchema.required(),
			active: Joi.bool().optional(),
			kind: Joi.string().valid("parent", "child").required(),
			data: Joi.any().optional(),
		}),
	),
});

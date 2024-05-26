import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";

export const crawlerJoiSchema = Joi.object({
	id: idJoiSchema,
	currentUser: Joi.any().required(),
	type: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	configs: Joi.object().pattern(
		Joi.string().required(),
		Joi.any().required(),
	),
});
